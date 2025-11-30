# ⚠️ ВНИМАНИЕ: Это пример spec-файла

Этот файл демонстрирует **формат и структуру** spec-файла на конкретном примере.
Используйте его как образец для создания своих spec-файлов в реальных проектах.

**Это НЕ реальный проект** — это шаблон-пример для понимания формата.

**Тип примера:** Миграция LLM API для бота (специфичный кейс)  
**Рекомендация:** Для более универсального примера см. `example-user-registration-spec.md`

---

# Tech Spec: LLM Migration from GPT-5 to OpenRouter + Claude Haiku 4.5

## Goal (Цель)
Migrate the bot from `OpenAI GPT-5-mini` to `OpenRouter API` with the `Claude Haiku 4.5` model to reduce costs and improve performance.

## Solution (Решение)
OpenRouter API is fully compatible with the OpenAI SDK. We'll continue using the existing `openai` library, changing only:
- `base_url` to `https://openrouter.ai/api/v1`
- Model name to `anthropic/claude-haiku-4.5`
- API key to OpenRouter key

This minimizes code changes while providing access to Claude's faster and more cost-effective Haiku model.

## Architecture (Архитектура)
[Описание архитектурных решений]

### What we're modifying (Что изменяем)
- `src/clients/openai_client.py`: Add `base_url` parameter to support OpenRouter endpoint
- `src/config.py`: Add OpenRouter API key and model configuration
- `src/main.py`: Update client initialization to use OpenRouter credentials
- `.env.example`: Document new environment variables
- `tests/unit/test_openai_client.py`: Update tests for OpenRouter configuration

### How it works (Как это работает)
The bot makes four types of LLM calls through `OpenAIClient`:
1. **Title generation** via `generate_title()`
2. **Text polishing** via `polish_post()`
3. **Quality verification** via `verify_post_quality()`
4. **Post matching fallback** via `check_post_match()`

All methods use `AsyncOpenAI.chat.completions.create()` internally. Due to OpenRouter's OpenAI-compatible API, we only need to change:
1. `base_url` from default to `https://openrouter.ai/api/v1`
2. Model from `gpt-5-mini` to `anthropic/claude-haiku-4.5`
3. API key from OpenAI to OpenRouter

## Implementation Steps (Шаги реализации)

### Step 1: Update config.py
**File:** `src/config.py`

**What to do:**
- Add `OPENROUTER_API_KEY` environment variable
- Add `OPENROUTER_MODEL` environment variable (default: `anthropic/claude-haiku-4.5`)
- Keep `OPENAI_API_KEY` for backward compatibility

**Acceptance Criteria:**
- [ ] `OPENROUTER_API_KEY` and `OPENROUTER_MODEL` added to config
- [ ] Default model value set correctly
- [ ] Old `OPENAI_API_KEY` still available

### Step 2: Update openai_client.py
**File:** `src/clients/openai_client.py`

**What to do:**
- Add `base_url` parameter to `AsyncOpenAI` initialization
- Make `base_url` configurable via config

**Acceptance Criteria:**
- [ ] `base_url` parameter added and configurable
- [ ] Default behavior unchanged if `base_url` not provided
- [ ] Works with OpenRouter endpoint

### Step 3: Update main.py initialization
**File:** `src/main.py`

**What to do:**
- Update `initialize_clients()` to use `OPENROUTER_API_KEY` instead of `OPENAI_API_KEY`
- Update model to use `OPENROUTER_MODEL`
- Add `base_url` set to `https://openrouter.ai/api/v1`
- Update log message to indicate OpenRouter usage

**Acceptance Criteria:**
- [ ] `OpenAIClient` initialized with `OPENROUTER_API_KEY` and `OPENROUTER_MODEL`
- [ ] `base_url` set to OpenRouter endpoint
- [ ] Config imports updated correctly
- [ ] Log message indicates OpenRouter usage
- [ ] Bot starts without errors

### Step 4: Update .env.example
**File:** `.env.example`

**What to do:**
- Add `OPENROUTER_API_KEY=` line
- Add `OPENROUTER_MODEL=anthropic/claude-haiku-4.5` line
- Add comments explaining new variables

**Acceptance Criteria:**
- [ ] New environment variables documented
- [ ] Comments explain purpose

### Step 5: Update tests
**File:** `tests/unit/test_openai_client.py`

**What to do:**
- Update test mocks to work with OpenRouter configuration
- Ensure tests pass with new setup

**Acceptance Criteria:**
- [ ] All tests pass
- [ ] Tests verify OpenRouter configuration

## Testing (Тестирование)

### Тесты для новых/изменённых функций
**⚠️ ОБЯЗАТЕЛЬНО:** Для каждой новой или изменённой функции должны быть написаны тесты.

#### Что нужно протестировать:
- [ ] `OpenAIClient` initialization: проверка использования OpenRouter credentials
- [ ] `generate_title()`: проверка работы с OpenRouter API
- [ ] `polish_post()`: проверка работы с OpenRouter API
- [ ] `verify_post_quality()`: проверка работы с OpenRouter API
- [ ] `check_post_match()`: проверка работы с OpenRouter API

#### Файлы с тестами:
- `tests/unit/test_openai_client.py`: обновлены тесты для работы с OpenRouter конфигурацией

#### Как запустить тесты:
```bash
pytest tests/unit/test_openai_client.py
```

### Ручное тестирование
- [ ] Запустить бота и проверить, что он инициализируется без ошибок
- [ ] Протестировать каждый тип LLM вызова (title generation, polishing, verification, matching)
- [ ] Проверить, что API вызовы идут на OpenRouter endpoint
- [ ] Проверить логи, подтверждающие использование OpenRouter

## Logging (Логирование)

**⚠️ ОБЯЗАТЕЛЬНО:** Добавь логирование для всех важных функций.

### Что нужно логировать:
- [ ] `initialize_clients()`: логировать инициализацию с указанием используемого API (OpenRouter)
- [ ] `generate_title()`: вход (параметры), выход (результат), ошибки
- [ ] `polish_post()`: вход (параметры), выход (результат), ошибки
- [ ] `verify_post_quality()`: вход (параметры), выход (результат), ошибки
- [ ] `check_post_match()`: вход (параметры), выход (результат), ошибки
- [ ] API вызовы к OpenRouter: запросы и ответы (на уровне INFO)

### Где логировать:
- Вход в функцию: параметры запроса
- Выход из функции: результат, статус выполнения
- Ошибки: детали ошибки, stack trace, параметры запроса
- Инициализация клиента: используемый API, модель, endpoint

### Уровни логирования:
- **INFO** — для обычных операций (инициализация, успешные вызовы)
- **ERROR** — для ошибок API вызовов, проблем с инициализацией

### Примеры:
- `logger.info("OpenAI client initialized (via OpenRouter), model: {model}")`
- `logger.info("Generating title for post {post_id}")`
- `logger.error("OpenRouter API call failed: {error}", exc_info=True)`

## Rollback Plan (План отката)
1. Revert changes to `src/main.py` to use `OPENAI_API_KEY`
2. Remove `base_url` parameter from `openai_client.py`
3. Revert config changes if needed
4. Restart bot with original OpenAI configuration

