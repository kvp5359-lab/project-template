# ✅ Design System с Figma Design Tokens - Готово!

## 🎉 Что создано

### 📁 Структура

```
design-system/
├── tokens/                           # Токены из Figma
│   └── design-tokens.tokens.json    # Пример токенов
├── scripts/                          # Скрипты генерации
│   └── generate-css.js              # Универсальный генератор CSS
├── generated/                        # Автоматически созданные файлы
│   └── tokens.css                   # 235 CSS переменных
├── examples/                         # Примеры использования
│   └── usage-example.css            # Готовые компоненты
├── README.md                         # Полная документация
└── QUICKSTART.md                     # Быстрый старт
```

### 🎨 Что экспортируется

✅ **Цвета** (13 переменных):
- Corporate: `--color-corporate-purple`
- Grayscale: `--color-grayscale-black`, `--color-grayscale-white`, и т.д.
- Informing: `--color-informing-error`, `--color-informing-approval`, и т.д.

✅ **Типографика** (24 переменные):
- Desktop: `--font-desktop-headlines-h1` до `h4`
- Tablet: `--font-tab-headlines-tab-h1` до `h4`
- Mobile: `--font-mob-headlines-mob-h1` до `h4`
- Body: `--font-body-txt-body-l`, `-m`, `-s`, `-xs`
- + Детальные свойства: `--typography-body-txt-body-s-fontsize`, `-lineheight`, и т.д.

✅ **Эффекты** (5 переменных):
- Тени: `--effect-small-shadow`, `--effect-medium-shadow`, `--effect-large-shadow-(for-pop-up-windows)`
- Input: `--effect-input-shadow`
- Extra: `--effect-extra-small-shadow`

✅ **Градиенты** (1 переменная):
- `--gradient-corporate-gradient: linear-gradient(159deg, #9d3fe7ff 0%, #602093ff 100%)`

---

## 🚀 Как использовать

### 1. В новом проекте

```bash
# Экспортируй токены из Figma
# Положи файл в design-system/tokens/
cp ~/Downloads/design-tokens.tokens.json design-system/tokens/

# Сгенерируй CSS
node design-system/scripts/generate-css.js

# Подключи в проект
<link rel="stylesheet" href="design-system/generated/tokens.css">
```

### 2. Используй в компонентах

```css
.button {
  background: var(--color-corporate-purple);
  color: var(--color-grayscale-white);
  font: var(--font-desktop-headlines-h4);
  box-shadow: var(--effect-medium-shadow);
}

.card {
  background: var(--color-grayscale-white);
  border: 1px solid var(--color-grayscale-border);
  box-shadow: var(--effect-small-shadow);
}
```

### 3. Обновление дизайна

```bash
# Изменил дизайн в Figma → Экспорт → Замена файла → Регенерация
node design-system/scripts/generate-css.js

# ✨ Всё обновилось автоматически!
```

---

## 📚 Документация

### Основные файлы:
- `design-system/README.md` - полная документация системы
- `design-system/QUICKSTART.md` - быстрый старт
- `design-system/examples/usage-example.css` - примеры компонентов
- `docs/ux-guidelines.md` - обновленные UX гайдлайны с токенами

### Обновленные разделы:
- ✅ Добавлен раздел "Design Tokens из Figma" в UX Guidelines
- ✅ Описан процесс работы с токенами (Figma → JSON → CSS → Код)
- ✅ Примеры всех цветов, шрифтов, теней, градиентов
- ✅ Руководство по обновлению токенов

---

## 🎯 Преимущества

✅ **Единый источник правды** - все значения хранятся в Figma
✅ **Автоматическая синхронизация** - изменения в Figma → обновление всего проекта
✅ **Консистентность** - все компоненты используют одни значения
✅ **Простота обновления** - один скрипт вместо ручного редактирования
✅ **Масштабируемость** - работает для проектов любого размера
✅ **Универсальность** - скрипт работает с любыми токенами из Figma

---

## 🔧 Технические детали

### Скрипт generate-css.js:
- ✅ Читает JSON из Figma
- ✅ Конвертирует в CSS переменные
- ✅ Форматирует цвета, размеры, шрифты
- ✅ Создает правильный CSS из теней (включая `inset` для inputs)
- ✅ Генерирует `linear-gradient` из градиентов Figma
- ✅ Пропускает grid объекты (слишком сложные для CSS переменных)
- ✅ 235 переменных из 2290 строк JSON

### Формат токенов:
```css
:root {
  /* Цвета */
  --color-corporate-purple: #9d3fe7ff;
  
  /* Типографика (готовый font shorthand) */
  --font-desktop-headlines-h1: normal 500 44px / 56.32px Poppins;
  
  /* Тени (готовый box-shadow) */
  --effect-medium-shadow: 0px 15px 30px 0px #3e134d17;
  
  /* Градиенты (готовый linear-gradient) */
  --gradient-corporate-gradient: linear-gradient(159deg, ...);
}
```

---

## ✨ Итог

**Создан полноценный универсальный механизм работы с Design Tokens для шаблона проекта.**

Теперь в любом новом проекте:
1. Экспортируешь токены из Figma
2. Запускаешь скрипт
3. Получаешь готовые CSS переменные
4. Все компоненты автоматически используют единую дизайн-систему

**Дизайнер меняет цвет в Figma → одна команда → весь проект обновлён!** 🎨✨

