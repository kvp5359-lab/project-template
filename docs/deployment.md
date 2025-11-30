# Deployment (Деплой)

> **💡 Инструкция:** Информация о серверах, процессе деплоя и управлении окружениями. AI использует это для помощи с деплоем и отладкой на сервере.

---

## Окружения (Environments)

### Production (Продакшн)
- **URL**: https://myapp.com
- **Назначение**: Реальные пользователи, стабильная версия
- **Хостинг**: [DigitalOcean / AWS / Vercel / Railway]
- **Сервер**: Ubuntu 22.04 LTS
- **IP**: `123.45.67.89` (или домен)
- **Как подключиться**:
  ```bash
  ssh deploy@myapp.com
  # или
  ssh deploy@123.45.67.89
  ```

### Staging (Тестовая среда)
- **URL**: https://staging.myapp.com
- **Назначение**: Тестирование перед релизом, демо для клиентов
- **Хостинг**: [тот же или отдельный]
- **Как подключиться**:
  ```bash
  ssh deploy@staging.myapp.com
  ```

### Development (Локальная разработка)
- **URL**: http://localhost:3000 (или другой порт)
- **Назначение**: Локальная разработка
- **Как запустить**: см. раздел "Локальная разработка"

---

## Переменные окружения

### Production переменные

**Где хранятся:**
- Локально (на сервере): `/home/deploy/myapp/.env`
- Или в панели хостинга (для Vercel, Railway и т.д.)

**Обязательные переменные:**
```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/myapp_production

# Security
SECRET_KEY=super-secret-production-key-min-32-chars
JWT_SECRET=another-secret-key-for-jwt

# External APIs
OPENAI_API_KEY=sk-...
STRIPE_SECRET_KEY=sk_live_...
SENDGRID_API_KEY=SG...

# Server
PORT=8000
HOST=0.0.0.0
NODE_ENV=production  # или ENVIRONMENT=production

# Redis (если используется)
REDIS_URL=redis://localhost:6379
```

### Staging переменные

Такие же как Production, но:
- Другая БД (`myapp_staging`)
- Тестовые ключи для платежей (Stripe test mode)
- Можно использовать меньшие лимиты API

### Development переменные

```bash
# Database (локальная)
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/myapp_dev

# Простые ключи для разработки
SECRET_KEY=dev-secret-key-not-for-production
JWT_SECRET=dev-jwt-secret

# Тестовые ключи API
OPENAI_API_KEY=sk-test...

# Debug режим
DEBUG=true
LOG_LEVEL=DEBUG
```

---

## Структура на сервере

### Production

```
/home/deploy/
└── myapp/
    ├── .env                    # Секреты (НЕ в Git!)
    ├── current/                # Текущая версия приложения
    │   ├── src/
    │   ├── requirements.txt    # или package.json
    │   ├── alembic/           # Миграции
    │   └── ...
    ├── logs/                   # Логи приложения
    │   ├── app.log
    │   ├── error.log
    │   └── access.log
    ├── backups/               # Бэкапы БД
    ├── uploads/               # Загруженные файлы (если хранятся локально)
    └── venv/                  # Virtual environment (Python)
        или node_modules/      # (Node.js)
```

### Доступ к файлам

```bash
# Перейти в папку приложения
cd /home/deploy/myapp/current

# Посмотреть логи
tail -f /home/deploy/myapp/logs/app.log

# Посмотреть переменные окружения
cat /home/deploy/myapp/.env  # ОСТОРОЖНО: содержит секреты!
```

---

## Процесс деплоя

### Автоматический деплой (GitHub Actions)

**Как работает:**
1. Делаешь `git push` в ветку `main`
2. GitHub Actions запускает CI/CD pipeline
3. Тесты запускаются автоматически
4. Если тесты прошли → деплой на сервер
5. Приложение перезапускается

**Файл:** `.github/workflows/deploy.yml`

**Ручной запуск:**
Можно запустить деплой вручную в GitHub → Actions → Deploy → Run workflow

### Ручной деплой

Если нужно задеплоить вручную:

#### Шаг 1: Подключиться к серверу
```bash
ssh deploy@myapp.com
```

#### Шаг 2: Перейти в папку приложения
```bash
cd /home/deploy/myapp/current
```

#### Шаг 3: Получить последние изменения
```bash
git pull origin main
```

#### Шаг 4: Установить зависимости (если изменились)

**Python:**
```bash
source ../venv/bin/activate
pip install -r requirements.txt
```

**Node.js:**
```bash
npm install
# или
yarn install
```

#### Шаг 5: Применить миграции БД
```bash
# Python (Alembic)
alembic upgrade head

# Node.js (Prisma)
npx prisma migrate deploy
```

#### Шаг 6: Перезапустить приложение
```bash
sudo systemctl restart myapp
# или
pm2 restart myapp
```

#### Шаг 7: Проверить что всё работает
```bash
# Проверить статус
sudo systemctl status myapp
# или
pm2 status

# Посмотреть логи
tail -f /home/deploy/myapp/logs/app.log
```

---

## Управление процессами

### Systemd (для Python/Flask/FastAPI)

**Статус приложения:**
```bash
sudo systemctl status myapp
```

**Запустить:**
```bash
sudo systemctl start myapp
```

**Остановить:**
```bash
sudo systemctl stop myapp
```

**Перезапустить:**
```bash
sudo systemctl restart myapp
```

**Автозапуск при старте сервера:**
```bash
sudo systemctl enable myapp
```

**Логи:**
```bash
sudo journalctl -u myapp -f
```

### PM2 (для Node.js)

**Статус:**
```bash
pm2 status
# или для конкретного приложения
pm2 show myapp
```

**Запустить:**
```bash
pm2 start ecosystem.config.js
# или
pm2 start npm --name "myapp" -- start
```

**Остановить:**
```bash
pm2 stop myapp
```

**Перезапустить:**
```bash
pm2 restart myapp
```

**Логи:**
```bash
pm2 logs myapp
# последние 100 строк
pm2 logs myapp --lines 100
```

**Автозапуск:**
```bash
pm2 startup
pm2 save
```

---

## Nginx (Reverse Proxy)

### Конфигурация

**Файл:** `/etc/nginx/sites-available/myapp`

**Пример конфигурации:**
```nginx
server {
    listen 80;
    server_name myapp.com www.myapp.com;

    # Redirect HTTP to HTTPS
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name myapp.com www.myapp.com;

    # SSL сертификаты (Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/myapp.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/myapp.com/privkey.pem;

    # Proxy к приложению
    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Статические файлы (если есть)
    location /static {
        alias /home/deploy/myapp/current/static;
        expires 30d;
    }

    # Логи
    access_log /var/log/nginx/myapp_access.log;
    error_log /var/log/nginx/myapp_error.log;
}
```

### Управление Nginx

```bash
# Проверить конфигурацию
sudo nginx -t

# Перезагрузить конфигурацию
sudo systemctl reload nginx

# Перезапустить
sudo systemctl restart nginx

# Статус
sudo systemctl status nginx

# Логи
sudo tail -f /var/log/nginx/myapp_access.log
sudo tail -f /var/log/nginx/myapp_error.log
```

---

## SSL сертификаты (Let's Encrypt)

### Установка Certbot

```bash
sudo apt install certbot python3-certbot-nginx
```

### Получение сертификата

```bash
sudo certbot --nginx -d myapp.com -d www.myapp.com
```

### Автообновление

Certbot автоматически настраивает cron для обновления.

**Проверить:**
```bash
sudo systemctl status certbot.timer
```

**Обновить вручную:**
```bash
sudo certbot renew
```

---

## Docker (если используется)

### Структура

```
myapp/
├── Dockerfile
├── docker-compose.yml
└── .env
```

### Запуск с Docker Compose

```bash
# Запустить все сервисы
docker-compose up -d

# Остановить
docker-compose down

# Перезапустить
docker-compose restart

# Логи
docker-compose logs -f

# Логи конкретного сервиса
docker-compose logs -f app
```

### Обновление приложения

```bash
# Получить изменения
git pull origin main

# Пересобрать образ
docker-compose build

# Перезапустить с новым образом
docker-compose up -d
```

---

## Откат изменений (Rollback)

### Если что-то пошло не так после деплоя

#### Способ 1: Откатить через Git

```bash
# Посмотреть последние коммиты
git log --oneline -5

# Откатиться к предыдущему коммиту
git reset --hard <commit-hash>

# Перезапустить приложение
sudo systemctl restart myapp
```

#### Способ 2: Откатить миграции БД

```bash
# Python (Alembic)
alembic downgrade -1  # откат на 1 миграцию назад

# Node.js (Prisma) - сложнее, нужно вручную создавать миграцию отката
```

#### Способ 3: Восстановить из бэкапа

```bash
# Восстановить БД из бэкапа
psql -U postgres myapp_production < /home/deploy/myapp/backups/backup_20250128.sql

# Откатить код
git reset --hard <previous-commit>

# Перезапустить
sudo systemctl restart myapp
```

---

## Мониторинг и здоровье приложения

### Health Check endpoint

**URL:** `https://myapp.com/health` или `/api/health`

**Ответ при нормальной работе:**
```json
{
  "status": "ok",
  "database": "connected",
  "redis": "connected",
  "version": "1.2.3"
}
```

### Проверка доступности

```bash
# Через curl
curl https://myapp.com/health

# Проверить что приложение слушает порт
sudo netstat -tulpn | grep 8000
```

### Системные метрики

```bash
# CPU и память
htop

# Диск
df -h

# Логи системы
sudo journalctl -xe
```

---

## Логи

### Где находятся

- **Приложение**: `/home/deploy/myapp/logs/app.log`
- **Nginx**: `/var/log/nginx/myapp_access.log` и `myapp_error.log`
- **System**: `sudo journalctl -u myapp`
- **PM2**: `pm2 logs myapp`

### Ротация логов

**Logrotate конфигурация** (`/etc/logrotate.d/myapp`):
```
/home/deploy/myapp/logs/*.log {
    daily
    rotate 30
    compress
    delaycompress
    notifempty
    create 0640 deploy deploy
    sharedscripts
}
```

---

## Частые проблемы и решения

### Приложение не запускается

**Проверить:**
```bash
# Логи
sudo journalctl -u myapp -n 50

# Процесс запущен?
ps aux | grep myapp

# Порт занят?
sudo netstat -tulpn | grep 8000
```

### 502 Bad Gateway (Nginx)

**Причины:**
- Приложение не запущено
- Приложение слушает не тот порт
- Firewall блокирует

**Решение:**
```bash
# Проверить что приложение запущено
sudo systemctl status myapp

# Проверить логи Nginx
sudo tail -f /var/log/nginx/myapp_error.log
```

### База данных недоступна

**Проверить:**
```bash
# PostgreSQL запущен?
sudo systemctl status postgresql

# Можно подключиться?
psql -U postgres -h localhost -d myapp_production
```

### Медленная работа

**Проверить:**
```bash
# CPU и память
htop

# Место на диске
df -h

# Логи на медленные запросы
grep "slow" /home/deploy/myapp/logs/app.log
```

---

## Безопасность

### Firewall (UFW)

```bash
# Разрешить SSH, HTTP, HTTPS
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443

# Включить firewall
sudo ufw enable

# Статус
sudo ufw status
```

### Обновления системы

```bash
# Обновить пакеты
sudo apt update && sudo apt upgrade -y

# Автоматические обновления безопасности
sudo apt install unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades
```

### Секреты

- **НЕ храни секреты в Git!**
- Используй `.env` файл на сервере
- Для CI/CD используй GitHub Secrets
- Регулярно ротируй ключи и пароли

---

## Checklist перед деплоем

- [ ] Все тесты проходят локально
- [ ] Код закоммичен и запушен в Git
- [ ] Обновлен CHANGELOG.md
- [ ] Проверены переменные окружения
- [ ] Миграции БД протестированы
- [ ] Есть план отката
- [ ] Уведомлена команда (если есть)

---

## 📝 Как заполнять этот файл

### Для нового проекта:
1. Опиши AI где и как будешь деплоить (VPS, Vercel, Railway и т.д.)
2. Скажи какой стек используешь (Python, Node.js)
3. Попроси: "Заполни deployment.md для [моего случая]"
4. AI создаст инструкции под твоё окружение

### При изменениях:
```
@.cursor/commands/update-docs.md Переехали на новый сервер, обнови deployment.md
```

### Советы:
- Добавь реальные IP и домены (но НЕ пароли!)
- Опиши процесс деплоя пошагово
- Добавь решения частых проблем
- Обнови после изменения инфраструктуры

---

**Удали этот раздел "Как заполнять" после заполнения файла**
