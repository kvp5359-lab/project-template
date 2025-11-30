# GitHub Actions для автоматических тестов

## Что это?

GitHub Actions автоматически запускает тесты при каждом коммите. Если тесты не проходят, вы сразу узнаете об этом.

## Как настроить

1. Откройте файл `.github/workflows/tests-template.yml`
2. Раскомментируйте секцию для вашего языка/фреймворка
3. Удалите шаг "Placeholder"
4. Настройте команды под ваш проект
5. Переименуйте файл в `tests.yml` (уберите `-template`)

## Примеры для популярных языков

### Python (pytest)
```yaml
- name: Set up Python
  uses: actions/setup-python@v4
  with:
    python-version: '3.11'
- name: Install dependencies
  run: pip install -r requirements.txt
- name: Run tests
  run: pytest
```

### Node.js (npm)
```yaml
- name: Set up Node.js
  uses: actions/setup-node@v3
  with:
    node-version: '18'
- name: Install dependencies
  run: npm install
- name: Run tests
  run: npm test
```

### Python (poetry)
```yaml
- name: Set up Python
  uses: actions/setup-python@v4
  with:
    python-version: '3.11'
- name: Install Poetry
  uses: snok/install-poetry@v1
- name: Install dependencies
  run: poetry install
- name: Run tests
  run: poetry run pytest
```

## Как это работает

1. Вы делаете коммит и пушите в GitHub
2. GitHub автоматически запускает тесты
3. Если тесты не проходят — вы видите красный крестик в коммите
4. Если проходят — зелёная галочка

## Важно

- Тесты запускаются автоматически — не нужно ничего делать вручную
- Если тесты не проходят, не мерджите изменения в основную ветку
- Попросите AI-агента настроить этот файл под ваш проект


