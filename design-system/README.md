# Design System

Дизайн-система проекта с интеграцией Design Tokens из Figma.

## 🎯 Как это работает

```
Figma (дизайн) → Design Tokens (JSON) → CSS Variables → Код проекта
```

**Одно изменение в Figma = обновление всего проекта**

---

## 📁 Структура

```
design-system/
├── tokens/                # Токены из Figma
│   └── design-tokens.tokens.json
├── scripts/              # Скрипты генерации
│   └── generate-css.js   # Генератор CSS переменных
├── generated/            # Автоматически созданные файлы
│   └── tokens.css        # CSS переменные
└── README.md             # Этот файл
```

---

## 🚀 Быстрый старт

### 1. Экспорт из Figma

1. Открой проект в Figma
2. Запусти плагин **"Design Tokens"**
3. Настрой экспорт (выбери нужные категории)
4. Нажми **"Export Design Token File"**
5. Сохрани как `design-tokens.tokens.json`

### 2. Добавь в проект

```bash
# Скопируй файл в папку tokens/
cp ~/Downloads/design-tokens.tokens.json design-system/tokens/
```

### 3. Сгенерируй CSS

**Вариант 1: Напрямую через Node.js**
```bash
node design-system/scripts/generate-css.js
```

**Вариант 2: Через npm скрипт (рекомендуется)**
```bash
# Установи зависимости (только первый раз)
npm install

# Генерация CSS
npm run tokens:generate
```

**Вариант 3: Автоматическая генерация при изменении файла**
```bash
# Запусти watcher (регенерирует CSS при изменении tokens.json)
npm run tokens:watch
```

✅ Готово! CSS переменные созданы в `design-system/generated/tokens.css`

---

## 🤖 Автоматизация

### NPM Scripts (рекомендуется)

Добавлен `package.json` с готовыми командами:

```bash
# Генерация CSS из токенов
npm run tokens:generate

# Автоматическая регенерация при изменении tokens.json
npm run tokens:watch

# Показать доступные команды
npm run tokens:help
```

### Преимущества npm scripts:
- ✅ Короткие команды вместо длинных путей
- ✅ Автоматическая регенерация с `tokens:watch`
- ✅ Единообразие для всех разработчиков
- ✅ Можно добавить в CI/CD

### Git Hooks (опционально)

Можешь автоматизировать генерацию через git hooks:

```bash
# .git/hooks/pre-commit
#!/bin/sh
# Регенерировать CSS перед коммитом, если токены изменились

if git diff --cached --name-only | grep -q "design-system/tokens/"; then
  echo "🎨 Токены изменились, регенерирую CSS..."
  npm run tokens:generate
  git add design-system/generated/tokens.css
fi
```

**Но для шаблона это не нужно** — лучше делать вручную для контроля.

---

## 🤖 Автоматизация

## 📖 Использование

### В HTML/CSS проектах

```html
<!-- Подключи CSS с токенами -->
<link rel="stylesheet" href="design-system/generated/tokens.css">
```

```css
/* Используй переменные */
.button {
  background: var(--color-corporate-purple);
  color: var(--color-grayscale-white);
  box-shadow: var(--effect-medium-shadow);
  font: var(--font-desktop-headlines-h4);
}

.card {
  background: var(--color-grayscale-white);
  border: 1px solid var(--color-grayscale-border);
  box-shadow: var(--effect-small-shadow);
}
```

### В React/Vue проектах

```javascript
// Импортируй токены
import '../design-system/generated/tokens.css';

// Используй в стилях
const Button = styled.button`
  background: var(--color-corporate-purple);
  color: var(--color-grayscale-white);
  padding: 16px 24px;
  border-radius: 8px;
`;
```

---

## 🔄 Обновление токенов

Когда дизайн изменился в Figma:

1. **Экспортируй новые токены** из Figma
2. **Замени файл** в `design-system/tokens/`
3. **Запусти генерацию**:
   ```bash
   node design-system/scripts/generate-css.js
   ```
4. **Коммит изменений**:
   ```bash
   git add design-system/
   git commit -m "Update design tokens from Figma"
   ```

✨ Все компоненты автоматически используют новые значения!

---

## 📊 Что экспортируется

### ✅ Цвета
- Corporate colors (фирменные цвета)
- Grayscale (оттенки серого)
- Informing colors (ошибки, успех, внимание)

**Пример:** `var(--color-corporate-purple)`

### ✅ Типографика
- Desktop headlines (H1-H4)
- Tablet headlines
- Mobile headlines
- Body text (разные размеры)

**Пример:** `var(--font-desktop-headlines-h1)`

### ✅ Эффекты
- Shadows (тени разных размеров)
- Gradients (градиенты)

**Пример:** `var(--effect-medium-shadow)`

### ✅ Сетки
- Desktop grids (12 колонок)
- Tablet grids (4-6 колонок)
- Mobile grids (2-3 колонки)
- Dashboard grids

---

## 🛠 Скрипт генерации

### Что делает `generate-css.js`:

1. ✅ Читает `tokens.json` из Figma
2. ✅ Конвертирует в CSS переменные
3. ✅ Форматирует значения (цвета, размеры, тени, градиенты)
4. ✅ Генерирует `tokens.css`
5. ✅ Добавляет комментарии и примеры

### Формат CSS переменных:

```css
:root {
  /* Цвета */
  --color-corporate-purple: #9d3fe7ff;
  
  /* Типографика */
  --font-desktop-headlines-h1: normal 500 44px / 56.32px Poppins;
  
  /* Эффекты */
  --effect-medium-shadow: 0px 15px 30px 0px #3e134d17;
  
  /* Градиенты */
  --gradient-corporate-gradient: linear-gradient(159.13deg, #9d3fe7ff 0%, #602093ff 100%);
}
```

---

## 📝 Требования

- **Node.js** (для запуска скриптов)
- **Figma** с плагином "Design Tokens"

---

## ❓ FAQ

### Как добавить новый цвет?

1. Добавь цвет в Figma (в Styles)
2. Экспортируй токены
3. Замени JSON файл
4. Запусти генерацию

### Можно ли редактировать `tokens.css` вручную?

❌ **Нет!** Этот файл автоматически генерируется. Все изменения будут потеряны при следующей генерации.

Вместо этого:
- Измени дизайн в Figma
- Или создай отдельный CSS файл для кастомных переменных

### Как работать без Figma?

Можешь вручную редактировать `design-tokens.tokens.json`, но это неудобно. Лучше использовать Figma как единый источник правды.

### Нужно ли коммитить `tokens.css`?

✅ **Да!** Коммить нужно:
- `design-tokens.tokens.json` (токены из Figma)
- `tokens.css` (сгенерированные CSS переменные)

Так другие разработчики получат готовые переменные без необходимости запускать генерацию.

---

## 🔗 Ссылки

- [Документация по UX Guidelines](../docs/ux-guidelines.md)
- [Плагин Design Tokens для Figma](https://www.figma.com/community/plugin/888356646278934516/design-tokens)
- [CSS Custom Properties (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)

---

**Вопросы?** Читай полную документацию в `docs/ux-guidelines.md`


