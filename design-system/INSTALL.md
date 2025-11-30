# 🚀 Установка и настройка

## Для нового проекта

### 1. Установи Node.js (если еще не установлен)

**macOS:**
```bash
# Через Homebrew
brew install node

# Проверь установку
node --version
npm --version
```

**Windows:**
- Скачай с https://nodejs.org/
- Установи LTS версию
- Проверь: `node --version`

**Linux:**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm

# Проверь
node --version
```

---

### 2. Установи зависимости проекта

```bash
# Перейди в папку проекта
cd path/to/your/project

# Установи зависимости
npm install
```

Это установит:
- **nodemon** — для автоматической регенерации при изменении файлов

---

### 3. Проверь доступные команды

```bash
npm run tokens:help
```

Вывод:
```
📖 Доступные команды:
  npm run tokens:generate - Генерация CSS из токенов
  npm run tokens:watch - Автоматическая регенерация при изменении файла
```

---

## Использование

### Генерация CSS из токенов

```bash
# Один раз сгенерировать
npm run tokens:generate
```

### Автоматическая регенерация

```bash
# Запусти watcher (оставь терминал открытым)
npm run tokens:watch

# Теперь при любом изменении tokens.json
# CSS автоматически регенерируется
```

**Как это работает:**
1. Открываешь терминал
2. Запускаешь `npm run tokens:watch`
3. Меняешь `design-system/tokens/design-tokens.tokens.json`
4. CSS автоматически обновляется!

---

## Без установки зависимостей

Если не хочешь устанавливать зависимости, используй Node.js напрямую:

```bash
# Генерация
node design-system/scripts/generate-css.js
```

**Минусы:**
- ❌ Длинная команда
- ❌ Нет автоматической регенерации
- ❌ Нужно помнить путь к скрипту

**Плюсы:**
- ✅ Не нужны зависимости
- ✅ Работает сразу

---

## Требования

### Минимальные:
- **Node.js** >= 14.x
- Любая ОС (macOS, Windows, Linux)

### Рекомендуемые:
- **Node.js** >= 18.x
- **npm** >= 9.x

Проверить версии:
```bash
node --version
npm --version
```

---

## Troubleshooting

### Ошибка: "command not found: node"
**Решение:** Установи Node.js (см. раздел 1)

### Ошибка: "Cannot find module"
**Решение:** Запусти `npm install`

### Ошибка: "permission denied"
**Решение:** 
```bash
# На macOS/Linux
sudo npm install

# Или измени права
chmod +x design-system/scripts/generate-css.js
```

### tokens:watch не работает
**Решение:** Убедись что установлен nodemon:
```bash
npm install
```

---

## FAQ

**Q: Нужно ли коммитить node_modules/?**  
A: ❌ Нет! Добавь в `.gitignore`:
```
node_modules/
```

**Q: Нужно ли коммитить package-lock.json?**  
A: ✅ Да! Это гарантирует одинаковые версии у всех.

**Q: Можно ли использовать yarn вместо npm?**  
A: ✅ Да!
```bash
yarn install
yarn tokens:generate
yarn tokens:watch
```

---

**Готово!** 🎉 Теперь ты можешь использовать npm команды для работы с токенами.

