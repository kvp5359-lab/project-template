# UX Guidelines (Гайдлайны UX/UI)

> **💡 Инструкция:** Правила дизайна, текстов и пользовательского опыта. AI использует это для создания интерфейсов в едином стиле.

---

## Тексты в интерфейсе

### Тон общения

[Опиши тон: дружелюбный, профессиональный, минималистичный, игривый и т.д.]

**Примеры:**
- Дружелюбный: "Привет! 👋 Давай создадим твой первый проект"
- Профессиональный: "Создать новый проект"
- Минималистичный: "Создать"

---

### Примеры текстов

#### Кнопки
- **Основные действия**: [стиль текстов]
  - Пример: "Сохранить", "Отправить", "Создать"
- **Второстепенные**: [стиль текстов]
  - Пример: "Отменить", "Назад", "Пропустить"

#### Сообщения об ошибках
- **Формат**: [как формулировать]
  - ❌ Плохо: "Ошибка 500"
  - ✅ Хорошо: "Что-то пошло не так. Попробуйте ещё раз через минуту"

#### Уведомления
- **Успех**: [стиль]
  - Пример: "✅ Изменения сохранены"
- **Ошибка**: [стиль]
  - Пример: "❌ Не удалось сохранить. Проверьте подключение к интернету"

#### Заголовки
- [Стиль заголовков]

---

### Запрещенные формулировки

❌ **Не используй:**
- [Пример плохого текста]
- [Технический жаргон без объяснения]

✅ **Используй вместо этого:**
- [Пример хорошего текста]
- [Понятное объяснение]

---

## Design Tokens из Figma

### 🎨 Как работает дизайн-система

Проект использует **Design Tokens** — единый источник правды для всех значений дизайна (цвета, шрифты, отступы, тени).

**Преимущества:**
- ✅ Один раз настроил в Figma → работает везде в коде
- ✅ Изменил цвет в Figma → автоматически обновился во всём проекте
- ✅ Дизайнер и разработчик работают с одними значениями

---

### 📋 Процесс работы с токенами

#### 1. **Дизайнер работает в Figma**
   - Создаёт/обновляет дизайн-систему
   - Настраивает цвета, шрифты, отступы
   - Плагин "Design Tokens" экспортирует всё в JSON

#### 2. **Экспорт токенов**
   ```
   Figma → Плагин "Design Tokens" → Export → tokens.json
   ```

#### 3. **Добавление в проект**
   - Положить файл в `design-system/tokens/`
   - Заменить старый `design-tokens.tokens.json`

#### 4. **Генерация CSS**
   ```bash
   node design-system/scripts/generate-css.js
   ```

#### 5. **Результат**
   - CSS переменные в `design-system/generated/tokens.css`
   - Используй их во всех компонентах

---

### 🔄 Обновление дизайна

Когда меняешь что-то в Figma:

1. Экспортируй новый `tokens.json`
2. Замени файл в `design-system/tokens/`
3. Запусти скрипт генерации
4. ✨ Всё обновилось автоматически!

**Не нужно вручную менять код в 100 местах!**

---

## Дизайн

### Цветовая схема

> **💡 Совет:** Все цвета берутся из Design Tokens. Используй CSS переменные вместо хардкода!

**Основные цвета:**
- **Corporate Purple**: `var(--color-corporate-purple)` — `#9d3fe7`
- **Black**: `var(--color-grayscale-black)` — `#1a141f`
- **White**: `var(--color-grayscale-white)` — `#ffffff`

**Grayscale:**
- **Hint Text**: `var(--color-grayscale-hint_text)` — `#4b3a5a`
- **Border**: `var(--color-grayscale-border)` — `#aba7af`
- **Disabled**: `var(--color-grayscale-disabled)` — `#d4d2d5`
- **Spacer**: `var(--color-grayscale-spacer)` — `#d9d1e0`
- **Spacer Light**: `var(--color-grayscale-spacer_light)` — `#e5e0eb`
- **Background Light Grey**: `var(--color-grayscale-bg_light_grey)` — `#f5f3f7`

**Информационные цвета:**
- **Link**: `var(--color-informing-link)` — `#0f0bab`
- **Error**: `var(--color-informing-error)` — `#d51a52`
- **Attention**: `var(--color-informing-attention)` — `#ff9500`
- **Approval**: `var(--color-informing-approval)` — `#00b998`

**Пример использования:**
```css
.button {
  background: var(--color-corporate-purple);
  color: var(--color-grayscale-white);
}

.error-message {
  color: var(--color-informing-error);
}
```

---

### Типографика

> **💡 Совет:** Все шрифты берутся из Design Tokens. Используй CSS переменные!

**Основной шрифт:** Poppins

**Desktop Headlines:**
- **H1**: 44px / 56.32px, weight 500 — `var(--font-desktop-headlines-h1)`
- **H2**: 30px / 36px, weight 500 — `var(--font-desktop-headlines-h2)`
- **H3**: 22px / 27.28px, weight 600 — `var(--font-desktop-headlines-h3)`
- **H4**: 18px / 23.76px, weight 700 — `var(--font-desktop-headlines-h4)`

**Tablet Headlines:**
- **H1**: 32px / 39.68px, weight 500 — `var(--font-tab-headlines-tab-h1)`
- **H2**: 24px / 30.72px, weight 500 — `var(--font-tab-headlines-tab-h2)`
- **H3**: 22px / 27.28px, weight 600 — `var(--font-tab-headlines-tab-h3)`
- **H4**: 18px / 23.76px, weight 700 — `var(--font-tab-headlines-tab-h4)`

**Mobile Headlines:**
- **H1**: 29px / 35.96px, weight 600 — `var(--font-mob-headlines-mob-h1)`
- **H2**: 22px / 28.16px, weight 600 — `var(--font-mob-headlines-mob-h2)`
- **H3**: 19px / 24.32px, weight 700 — `var(--font-mob-headlines-mob-h3)`
- **H4**: 16px / 20.48px, weight 700 — `var(--font-mob-headlines-mob-h4)`

**Body Text:**
- **Large**: 20px / 28.8px, weight 400 — `var(--font-body-txt-body_l)`
- **Medium**: 18px / 23.76px, weight 300 — `var(--font-body-txt-body-m)`
- **Medium Regular**: 18px / 23.76px, weight 400 — `var(--font-body-txt-body-m-regular)`
- **Small**: 16px / 23.68px, weight 300 — `var(--font-body-txt-body-s)`
- **Small Regular**: 16px / 23.68px, weight 400 — `var(--font-body-txt-body-s-regular)`
- **Extra Small**: 14px / 19.6px, weight 400 — `var(--font-body-txt-body-xs)`

**Пример использования:**
```css
h1 {
  font: var(--font-desktop-headlines-h1);
}

@media (max-width: 768px) {
  h1 {
    font: var(--font-mob-headlines-mob-h1);
  }
}

p {
  font-family: Poppins;
  font-size: var(--typography-body-txt-body-s-fontsize);
  line-height: var(--typography-body-txt-body-s-lineheight);
}
```

---

### Тени и эффекты

> **💡 Совет:** Используй готовые тени из Design Tokens для единообразия.

**Доступные тени:**
- **Extra Small**: `var(--effect-extra-small-shadow)` — мягкая тень для мелких элементов
- **Small**: `var(--effect-small-shadow)` — тень для карточек
- **Medium**: `var(--effect-medium-shadow)` — средняя тень для выделения
- **Large**: `var(--effect-large-shadow-(for-pop-up-windows))` — большая тень для модальных окон
- **Input Shadow**: `var(--effect-input-shadow)` — внутренняя тень для полей ввода

**Градиент:**
- **Corporate Gradient**: `var(--gradient-corporate-gradient)` — фирменный градиент (159.13°, #9d3fe7 → #602093)

**Пример использования:**
```css
.card {
  box-shadow: var(--effect-medium-shadow);
}

.modal {
  box-shadow: var(--effect-large-shadow-(for-pop-up-windows));
}

.input {
  box-shadow: var(--effect-input-shadow);
}

.hero-section {
  background: var(--gradient-corporate-gradient);
}
```

---

### Отступы и spacing

> **💡 Совет:** Используй систему сеток из Design Tokens для адаптивных layout'ов.

**Система сеток:**

**Desktop (12 колонок):**
- Gutter 30px: `1320px`, `1200px`, `960px`
- Gutter 20px: `1296px`, `1176px`, `960px`
- Gutter 10px: `1272px`, `1176px`, `960px`
- Responsive: offset 24px, row 4px

**Tablet (4-6 колонок):**
- 6 columns: gutter 20px, 16px, 8px
- 4 columns: gutter 20px, 16px, 8px
- Offset: 20px, row 4px

**Mobile (2-3 колонки):**
- 3 columns: gutter 16px, 8px
- 2 columns: gutter 16px, 8px
- Offset: 16px, row 4px

**Базовые отступы:**
- Используй кратные 4px: 4, 8, 16, 20, 24, 30, 48
- Между секциями: 48-80px
- Внутри карточек: 16-24px
- Между элементами: 8-16px

**Пример:**
```css
.container {
  padding: 24px;
  gap: 16px;
}

@media (min-width: 1200px) {
  .container {
    max-width: 1200px;
    padding: 48px;
    gap: 30px;
  }
}
```

---

### Компоненты

#### [Компонент 1: например, Кнопки]
- **Размеры**: [small, medium, large]
- **Варианты**: [primary, secondary, outline]
- **Стили**: [описание]
- **Когда использовать**: [рекомендации]

#### [Компонент 2: например, Карточки]
- **Стиль**: [описание]
- **Использование**: [где и как]

---

## UX паттерны

### [Паттерн 1: например, Формы]

**Как делать:**
- [Правило 1]
- [Правило 2]

**Как НЕ делать:**
- ❌ [Антипаттерн 1]
- ❌ [Антипаттерн 2]

---

### [Паттерн 2: например, Навигация]

**Как делать:**
- [Правило]

---

## Адаптивность

### Breakpoints

- **Mobile**: до [значение]px
- **Tablet**: от [значение]px до [значение]px
- **Desktop**: от [значение]px

---

### Правила адаптации

- [Правило 1: например, на мобильных кнопки на всю ширину]
- [Правило 2: например, меню сворачивается в бургер на мобильных]

---

## Доступность (Accessibility)

- [Правило 1: например, все изображения должны иметь alt текст]
- [Правило 2: например, контрастность текста минимум 4.5:1]
- [Правило 3: например, вся функциональность доступна с клавиатуры]
- [Правило 4: например, используем семантические HTML теги]

---

## Примеры

### ✅ Хороший пример
[Описание или ссылка на скриншот хорошего примера]

### ❌ Плохой пример
[Описание или ссылка на скриншот плохого примера с объяснением почему плохо]

---

## 📝 Как заполнять этот файл

### Для нового проекта:
1. Опиши AI стиль твоего интерфейса
2. Покажи примеры (скриншоты или ссылки на Figma)
3. Попроси: "Заполни ux-guidelines.md на основе дизайна"
4. AI структурирует правила

### При изменениях:
```
@.cursor/commands/update-docs.md Изменили цветовую схему, обнови ux-guidelines.md
```

### Советы:
- Добавляй примеры — хорошие и плохие
- Указывай конкретные значения (размеры, цвета)
- Объясняй "почему" выбран такой стиль
- Обновляй при изменении дизайн-системы
- Ссылайся на Figma или другие дизайны

---

**Удали этот раздел "Как заполнять" после заполнения файла**
