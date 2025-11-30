# Architecture (Архитектура)

> **💡 Инструкция:** Опиши технологии, структуру проекта и основные архитектурные решения. AI использует это для правильного написания кода.

---

## Технологический стек

### Backend
- **[Фреймворк]**: [название и версия] — [для чего используется]
- **[Язык]**: [версия] — [основной язык бэкенда]
- **[Другие технологии]**: [описание]

**Пример для Python проекта:**
> - **FastAPI**: 0.104.1 — веб-фреймворк для API
> - **Python**: 3.11 — основной язык
> - **SQLAlchemy**: 2.0.23 — ORM для работы с БД
> - **Pydantic**: 2.5.0 — валидация данных
> - **Celery**: 5.3.4 — фоновые задачи

**Пример для Node.js проекта:**
> - **Express**: 4.18.2 — веб-фреймворк
> - **Node.js**: 20.x — runtime
> - **TypeScript**: 5.3.0 — типизация
> - **Prisma**: 5.7.0 — ORM
> - **Bull**: 4.12.0 — очереди задач

### Frontend
- **[Фреймворк]**: [название] — [для чего]
- **[Другие библиотеки]**: [описание]

**Пример:**
> - **React**: 18.2.0 — UI фреймворк
> - **TypeScript**: 5.3.0 — типизация
> - **Tailwind CSS**: 3.4.0 — стили
> - **React Query**: 5.14.0 — управление данными
> - **Zustand**: 4.4.7 — state management

### База данных
- **[Тип БД]**: [версия] — [назначение]

**Пример:**
> - **PostgreSQL**: 15.x — основная БД для данных
> - **Redis**: 7.x — кэш и очереди
> - **S3-совместимое хранилище** — файлы и документы

### Инфраструктура
- **[Инструмент]**: [для чего]

**Пример:**
> - **Docker**: контейнеризация
> - **Nginx**: reverse proxy
> - **GitHub Actions**: CI/CD
> - **Sentry**: мониторинг ошибок
> - **Vercel/Railway/DigitalOcean**: хостинг

---

## Структура папок

```
project/
├── src/                    # Исходный код
│   ├── api/               # API endpoints
│   ├── models/            # Модели данных
│   ├── services/          # Бизнес-логика
│   ├── utils/             # Утилиты
│   └── config/            # Конфигурация
├── tests/                 # Тесты
│   ├── unit/             # Unit тесты
│   └── integration/      # Integration тесты
├── docs/                  # Документация
├── scripts/               # Скрипты (деплой, миграции)
├── .env.example           # Шаблон переменных окружения
├── requirements.txt       # Зависимости (Python)
│   или package.json      # Зависимости (Node.js)
└── README.md             # Описание проекта
```

### Детальное описание папок

#### `src/` или `app/`
Основной код приложения

**Пример для API проекта:**
```
src/
├── api/
│   ├── routes/          # Маршруты (endpoints)
│   ├── dependencies.py  # Зависимости FastAPI
│   └── middleware.py    # Middleware
├── core/
│   ├── config.py        # Настройки приложения
│   ├── security.py      # Авторизация, JWT
│   └── database.py      # Подключение к БД
├── models/              # Модели БД (SQLAlchemy/Prisma)
├── schemas/             # Pydantic схемы для валидации
├── services/            # Бизнес-логика
├── crud/                # CRUD операции
└── utils/               # Вспомогательные функции
```

**Пример для веб-приложения (React):**
```
src/
├── components/          # React компоненты
│   ├── common/         # Общие компоненты (Button, Input)
│   ├── features/       # Компоненты функций
│   └── layouts/        # Layouts (Header, Footer)
├── pages/              # Страницы
├── hooks/              # Custom hooks
├── stores/             # State management
├── api/                # API клиент
├── utils/              # Утилиты
└── types/              # TypeScript типы
```

#### `tests/`
Все тесты проекта
```
tests/
├── unit/               # Unit тесты для функций
├── integration/        # Тесты взаимодействия модулей
├── e2e/               # End-to-end тесты (опционально)
├── fixtures/          # Тестовые данные
└── conftest.py        # Конфигурация pytest (для Python)
    или jest.config.js # Конфигурация Jest (для JS/TS)
```

---

## Ключевые зависимости

### Основные библиотеки

**Python пример:**
- `fastapi>=0.104.0` — веб-фреймворк
- `sqlalchemy>=2.0.0` — ORM
- `pydantic>=2.5.0` — валидация
- `python-jose[cryptography]` — JWT токены
- `passlib[bcrypt]` — хэширование паролей
- `python-multipart` — загрузка файлов
- `pytest>=7.4.0` — тестирование
- `httpx>=0.25.0` — HTTP клиент для тестов

**Node.js пример:**
- `express@^4.18.0` — веб-фреймворк
- `@prisma/client@^5.7.0` — ORM
- `zod@^3.22.0` — валидация
- `jsonwebtoken@^9.0.0` — JWT
- `bcrypt@^5.1.0` — хэширование
- `jest@^29.7.0` — тестирование
- `supertest@^6.3.0` — тестирование API

### Внешние сервисы

**Пример:**
- **OpenAI API** — генерация текста (GPT-4)
  - Эндпоинт: `https://api.openai.com/v1/`
  - Документация: https://platform.openai.com/docs
  - Переменная окружения: `OPENAI_API_KEY`

- **Stripe** — приём платежей
  - Эндпоинт: `https://api.stripe.com/v1/`
  - Документация: https://stripe.com/docs/api
  - Переменные: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`

- **SendGrid** — отправка email
  - API: https://api.sendgrid.com/v3/
  - Переменная: `SENDGRID_API_KEY`

---

## Архитектурные решения

### Паттерн: Repository Pattern (для работы с БД)

**Описание:**
Разделяем логику доступа к данным (CRUD) и бизнес-логику (services).

**Почему выбрано:**
- Легче тестировать (можно мокать репозитории)
- Бизнес-логика не зависит от конкретной БД
- Проще менять источник данных

**Структура:**
```
src/
├── repositories/        # CRUD операции
│   └── user_repository.py
└── services/           # Бизнес-логика
    └── user_service.py
```

**Пример кода:**
```python
# repositories/user_repository.py
class UserRepository:
    def get_by_id(self, user_id: int) -> User:
        return db.query(User).filter(User.id == user_id).first()
    
    def create(self, user_data: UserCreate) -> User:
        user = User(**user_data.dict())
        db.add(user)
        db.commit()
        return user

# services/user_service.py
class UserService:
    def __init__(self, user_repo: UserRepository):
        self.user_repo = user_repo
    
    def register_user(self, user_data: UserCreate) -> User:
        # Бизнес-логика
        if self.user_repo.get_by_email(user_data.email):
            raise ValueError("Email already exists")
        
        hashed_password = hash_password(user_data.password)
        user_data.password = hashed_password
        
        return self.user_repo.create(user_data)
```

### Паттерн: Dependency Injection (FastAPI)

**Описание:**
Используем DI для внедрения зависимостей (БД, сервисы) в endpoints.

**Пример:**
```python
from fastapi import Depends

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/users/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
    return db.query(User).filter(User.id == user_id).first()
```

### Паттерн: Environment-based Configuration

**Описание:**
Вся конфигурация (ключи, настройки) хранится в переменных окружения.

**Почему:**
- Безопасность (секреты не в коде)
- Легко менять настройки для разных окружений (dev, staging, prod)

**Пример:**
```python
# config.py
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str
    secret_key: str
    openai_api_key: str
    
    class Config:
        env_file = ".env"

settings = Settings()
```

---

## Внешние интеграции

### OpenAI API (пример)
**Назначение:** Генерация текста для документов

**Как работает:**
1. Пользователь запрашивает генерацию
2. Backend отправляет запрос к OpenAI API
3. Получаем ответ и сохраняем в БД

**API Endpoints:**
- `POST /v1/chat/completions` — генерация текста

**Файлы:**
- `src/services/openai_service.py` — логика работы с API
- `src/api/routes/generation.py` — endpoint для пользователя

**Переменные окружения:**
- `OPENAI_API_KEY` — ключ API
- `OPENAI_MODEL` — модель (по умолчанию: gpt-4)

---

## Важные файлы

### Конфигурация

- **`.env`** — секреты и настройки (НЕ коммитится в Git!)
- **`env.example`** — шаблон для `.env`
- **`config.py`** или **`config.ts`** — загрузка настроек из `.env`

### Зависимости

**Python:**
- **`requirements.txt`** — основные зависимости
- **`requirements-dev.txt`** — зависимости для разработки (тесты, линтеры)

**Node.js:**
- **`package.json`** — зависимости и скрипты
- **`package-lock.json`** или **`yarn.lock`** — locked версии

### Docker

- **`Dockerfile`** — образ приложения
- **`docker-compose.yml`** — локальная разработка (БД, Redis и т.д.)

### CI/CD

- **`.github/workflows/`** — GitHub Actions для тестов и деплоя

---

## База данных

### Миграции

**Python (Alembic):**
```bash
# Создать миграцию
alembic revision --autogenerate -m "Add users table"

# Применить миграции
alembic upgrade head
```

**Node.js (Prisma):**
```bash
# Создать миграцию
npx prisma migrate dev --name add_users_table

# Применить миграции
npx prisma migrate deploy
```

**Где хранятся:**
- Python: `alembic/versions/`
- Node.js: `prisma/migrations/`

---

## API структура

### REST API

**Формат endpoints:**
```
GET    /api/v1/users          # Список пользователей
GET    /api/v1/users/:id      # Один пользователь
POST   /api/v1/users          # Создать пользователя
PUT    /api/v1/users/:id      # Обновить полностью
PATCH  /api/v1/users/:id      # Обновить частично
DELETE /api/v1/users/:id      # Удалить
```

### Формат ответов

**Успех:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Ошибка:**
```json
{
  "success": false,
  "error": {
    "code": "USER_NOT_FOUND",
    "message": "User with ID 123 not found"
  }
}
```

---

## 📝 Как заполнять этот файл

### Для нового проекта:
1. Скажи AI какой стек используешь (Python/Node.js/Go и т.д.)
2. Объясни структуру проекта
3. Попроси: "Заполни `docs/architecture.md` для [Python FastAPI / Node.js Express / др.] проекта"
4. AI создаст правильную структуру под твой стек

### При изменениях:
```
@.cursor/commands/update-docs.md Добавили интеграцию с Stripe, обнови architecture.md
```

### Советы:
- Укажи версии технологий — это важно для AI
- Опиши структуру папок — AI будет создавать файлы в правильных местах
- Добавь примеры кода для паттернов проекта
- Обновляй при добавлении новых интеграций

---

**Удали этот раздел "Как заполнять" после заполнения файла**
