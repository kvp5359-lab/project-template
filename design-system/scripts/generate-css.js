#!/usr/bin/env node

/**
 * Универсальный скрипт генерации CSS переменных из Design Tokens (Figma)
 * 
 * Использование:
 *   node design-system/scripts/generate-css.js
 * 
 * Скрипт читает tokens.json и генерирует CSS переменные в generated/tokens.css
 */

const fs = require('fs');
const path = require('path');

// Пути к файлам
const TOKENS_PATH = path.join(__dirname, '../tokens/design-tokens.tokens.json');
const OUTPUT_PATH = path.join(__dirname, '../generated/tokens.css');

/**
 * Конвертирует вложенный объект токенов в плоский объект CSS переменных
 */
function flattenTokens(obj, prefix = '', result = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const cssKey = `${prefix}${key.replace(/\s+/g, '-').toLowerCase()}`;
    
    if (value && typeof value === 'object') {
      // Проверяем тип токена в начале
      if (value.type === 'custom-fontStyle') {
        // Специальная обработка для шрифтов
        result[cssKey] = formatFontStyle(value.value);
      } else if (value.type === 'custom-shadow') {
        // Специальная обработка для теней
        result[cssKey] = formatShadow(value.value);
      } else if (value.type === 'custom-gradient') {
        // Специальная обработка для градиентов
        result[cssKey] = formatGradient(value.value);
      } else if (value.type === 'custom-grid') {
        // Пропускаем grid объекты
        continue;
      } else if (value.value !== undefined) {
        // Если есть поле value, это конечный токен
        // Пропускаем grid объекты (они слишком сложные для CSS переменных)
        if (isGridObject(value.value)) {
          continue;
        }
        result[cssKey] = formatValue(value);
      } else {
        // Рекурсивно обрабатываем вложенные объекты
        flattenTokens(value, `${cssKey}-`, result);
      }
    }
  }
  return result;
}

/**
 * Форматирует значение токена в CSS формат
 */
function formatValue(token) {
  const { value, type } = token;
  
  // Обработка разных типов токенов
  switch (type) {
    case 'color':
      return value;
    
    case 'dimension':
      return typeof value === 'number' ? `${value}px` : value;
    
    case 'number':
      return value;
    
    case 'string':
      return value;
    
    default:
      // Если тип не определен, возвращаем как есть
      return typeof value === 'string' ? value : JSON.stringify(value);
  }
}

/**
 * Форматирует стиль шрифта в CSS
 */
function formatFontStyle(fontStyle) {
  if (!fontStyle) return '';
  
  const parts = [];
  
  if (fontStyle.fontStyle) parts.push(fontStyle.fontStyle);
  if (fontStyle.fontWeight) parts.push(fontStyle.fontWeight);
  if (fontStyle.fontSize) parts.push(`${fontStyle.fontSize}px`);
  if (fontStyle.lineHeight) parts.push(`/ ${fontStyle.lineHeight}px`);
  if (fontStyle.fontFamily) parts.push(fontStyle.fontFamily);
  
  return parts.join(' ');
}

/**
 * Форматирует тень в CSS box-shadow
 */
function formatShadow(shadow) {
  if (!shadow) return 'none';
  
  const { offsetX = 0, offsetY = 0, radius = 0, spread = 0, color = '#000' } = shadow;
  
  const shadowType = shadow.shadowType === 'innerShadow' ? 'inset ' : '';
  return `${shadowType}${offsetX}px ${offsetY}px ${radius}px ${spread}px ${color}`;
}

/**
 * Форматирует градиент в CSS linear-gradient
 */
function formatGradient(gradient) {
  if (!gradient || !gradient.stops) return 'none';
  
  const angle = Math.round(gradient.rotation || 0);
  const stops = gradient.stops
    .map(stop => `${stop.color} ${Math.round(stop.position * 100)}%`)
    .join(', ');
  
  return `linear-gradient(${angle}deg, ${stops})`;
}

/**
 * Проверяет, является ли объект объектом grid (сетки)
 */
function isGridObject(obj) {
  return obj && (obj.pattern === 'columns' || obj.pattern === 'rows');
}

/**
 * Генерирует CSS файл с переменными
 */
function generateCSS() {
  try {
    console.log('🎨 Читаю Design Tokens из Figma...');
    
    // Читаем JSON с токенами
    const tokensData = JSON.parse(fs.readFileSync(TOKENS_PATH, 'utf8'));
    
    console.log('✨ Преобразую токены в CSS переменные...');
    
    // Конвертируем в CSS переменные
    const cssVars = flattenTokens(tokensData);
    
    // Формируем CSS код
    let css = `/**
 * Design Tokens - CSS Variables
 * 
 * Автоматически сгенерировано из Figma Design Tokens
 * НЕ РЕДАКТИРУЙ ЭТОТ ФАЙЛ ВРУЧНУЮ!
 * 
 * Для обновления:
 * 1. Экспортируй токены из Figma
 * 2. Замени tokens.json
 * 3. Запусти: node design-system/scripts/generate-css.js
 */

:root {
`;
    
    // Добавляем все переменные
    for (const [key, value] of Object.entries(cssVars)) {
      css += `  --${key}: ${value};\n`;
    }
    
    css += `}

/* 
 * Примеры использования:
 * 
 * .button {
 *   background: var(--color-corporate-purple);
 *   font: var(--font-desktop-headlines-h1);
 *   box-shadow: var(--effect-medium-shadow);
 * }
 * 
 * .text {
 *   font-family: Poppins;
 *   font-size: var(--typography-body-txt-body-s-fontsize);
 *   line-height: var(--typography-body-txt-body-s-lineheight);
 * }
 */
`;
    
    // Создаем папку generated, если её нет
    const outputDir = path.dirname(OUTPUT_PATH);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    // Записываем CSS файл
    fs.writeFileSync(OUTPUT_PATH, css, 'utf8');
    
    console.log(`✅ CSS переменные успешно сгенерированы!`);
    console.log(`📁 Файл: ${OUTPUT_PATH}`);
    console.log(`📊 Всего переменных: ${Object.keys(cssVars).length}`);
    
  } catch (error) {
    console.error('❌ Ошибка при генерации CSS:', error.message);
    process.exit(1);
  }
}

// Запускаем генерацию
generateCSS();

