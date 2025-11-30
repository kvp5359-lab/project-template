# 🚀 Быстрый старт с Design Tokens

## Для нового проекта

### 1. Экспортируй токены из Figma

```bash
# В Figma:
# 1. Открой плагин "Design Tokens"
# 2. Export Design Token File
# 3. Сохрани как design-tokens.tokens.json
```

### 2. Добавь в проект

```bash
# Скопируй файл в папку tokens/
cp ~/Downloads/design-tokens.tokens.json design-system/tokens/
```

### 3. Сгенерируй CSS

```bash
# Вариант 1: NPM скрипт (рекомендуется)
npm install  # только первый раз
npm run tokens:generate

# Вариант 2: Напрямую через Node.js
node design-system/scripts/generate-css.js

# Вывод:
# ✅ CSS переменные успешно сгенерированы!
# 📁 Файл: design-system/generated/tokens.css
# 📊 Всего переменных: 235
```

**💡 Совет:** Используй `npm run tokens:watch` для автоматической регенерации при изменении файла!

### 4. Подключи в проект

```html
<!-- В HTML -->
<link rel="stylesheet" href="design-system/generated/tokens.css">
```

```css
/* В CSS */
@import 'design-system/generated/tokens.css';
```

```javascript
// В React/Vue
import '../design-system/generated/tokens.css';
```

### 5. Используй токены!

```css
.button {
  background: var(--color-corporate-purple);
  color: var(--color-grayscale-white);
  font: var(--font-desktop-headlines-h4);
  box-shadow: var(--effect-medium-shadow);
}
```

---

## Обновление дизайна

Когда изменился дизайн в Figma:

```bash
# 1. Экспортируй новый файл из Figma
# 2. Замени старый
cp ~/Downloads/design-tokens.tokens.json design-system/tokens/

# 3. Регенерируй CSS
npm run tokens:generate
# или: node design-system/scripts/generate-css.js

# 4. Коммит
git add design-system/
git commit -m "Update design tokens from Figma"
```

✨ Все компоненты автоматически обновились!

---

## 🚀 Бонус: Автоматическая регенерация

```bash
# Запусти в отдельном терминале
npm run tokens:watch

# Теперь при любом изменении tokens.json 
# CSS автоматически регенерируется!
```

---

## Полезные ссылки

- 📖 [Полная документация](README.md)
- 🎨 [UX Guidelines](../docs/ux-guidelines.md)
- 💡 [Примеры использования](examples/usage-example.css)
- 🔌 [Плагин Figma](https://www.figma.com/community/plugin/888356646278934516/design-tokens)

---

## ❓ Частые вопросы

**Q: Можно ли редактировать tokens.css?**  
A: ❌ Нет! Он автоматически генерируется. Меняй дизайн в Figma.

**Q: Как добавить свой цвет?**  
A: Добавь в Figma Styles → экспортируй → регенерируй CSS.

**Q: Что делать если нет Node.js?**  
A: Установи Node.js: https://nodejs.org/

---

**Готово! 🎉 Теперь у тебя единая дизайн-система из Figma в коде.**

