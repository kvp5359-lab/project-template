# Database (База данных)

> **💡 Инструкция:** Описание схемы БД, таблиц, связей и работы с данными. AI использует это для правильного написания запросов и миграций.

---

## Тип базы данных

[PostgreSQL / MySQL / MongoDB / SQLite / другое]

**Версия:** [версия]

**Почему выбрали:**
- [Причина 1]
- [Причина 2]

---

## Схема базы данных

### Таблица: `[название_таблицы]`

**Назначение:** [Для чего используется эта таблица]

**Поля:**
- `id`: [тип] PRIMARY KEY — [описание]
- `[поле]`: [тип] — [описание]
- `created_at`: TIMESTAMP — дата создания
- `updated_at`: TIMESTAMP — дата обновления

**Индексы:**
- `idx_[название]` на `[поле]` — [для чего нужен индекс]

**Связи:**
- `[таблица].[поле]` → `[другая_таблица].[поле]` (тип связи)

**Пример SQL:**
```sql
CREATE TABLE [название] (
    id SERIAL PRIMARY KEY,
    [поля]...
);

CREATE INDEX [индекс] ON [таблица]([поле]);
```

---

## ER Диаграмма

```
┌─────────────┐
│  [Таблица1] │
│─────────────│
│ id (PK)     │───┐
│ [поле]      │   │
└─────────────┘   │
                  │
                  ↓
          ┌─────────────┐
          │  [Таблица2] │
          │─────────────│
          │ id (PK)     │
          │ [поле]      │
          └─────────────┘
```

---

## Миграции

### Инструмент миграций

**Python (Alembic):**
```bash
# Создать новую миграцию
alembic revision --autogenerate -m "Описание изменений"

# Применить все миграции
alembic upgrade head

# Откатить последнюю миграцию
alembic downgrade -1
```

**Node.js (Prisma):**
```bash
# Создать миграцию
npx prisma migrate dev --name описание_изменений

# Применить миграции (production)
npx prisma migrate deploy
```

**Django:**
```bash
# Создать миграции
python manage.py makemigrations

# Применить миграции
python manage.py migrate
```

### Где хранятся миграции

- Python: `alembic/versions/`
- Node.js: `prisma/migrations/`
- Django: `[app]/migrations/`

### Правила работы с миграциями

1. **Всегда создавай миграцию** при изменении схемы БД
2. **Не редактируй старые миграции** — создавай новую
3. **Тестируй миграции локально** перед применением на продакшене
4. **Делай rollback план** — как откатить миграцию
5. **Коммить миграции в Git** — они часть кода

---

## Работа с данными

### Основные запросы

#### Пример запроса 1
```sql
SELECT [поля]
FROM [таблица]
WHERE [условие]
ORDER BY [поле] DESC;
```

#### Пример запроса 2
```sql
-- Описание что делает запрос
SELECT ...
```

---

## ORM модели

### Python (SQLAlchemy)

```python
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship

class [Модель](Base):
    __tablename__ = "[таблица]"
    
    id = Column(Integer, primary_key=True, index=True)
    [поле] = Column(String, nullable=False)
    
    # Relationships
    [связь] = relationship("[ДругаяМодель]", back_populates="[обратная_связь]")
```

### Node.js (Prisma)

```prisma
model [Модель] {
  id        Int      @id @default(autoincrement())
  [поле]    String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  // Relations
  [связь]   [ДругаяМодель][]
  
  @@map("[таблица]")
}
```

---

## Резервное копирование

### Настройки бэкапа

- **Частота**: [как часто]
- **Где хранится**: [место хранения]
- **Retention**: [сколько хранить]

### Создание бэкапа вручную

```bash
# PostgreSQL
pg_dump -U [user] -h [host] [dbname] > backup_$(date +%Y%m%d).sql

# MySQL
mysqldump -u [user] -p [dbname] > backup_$(date +%Y%m%d).sql
```

### Восстановление из бэкапа

```bash
# PostgreSQL
psql -U [user] -h [host] [dbname] < backup.sql

# MySQL
mysql -u [user] -p [dbname] < backup.sql
```

---

## Производительность

### Оптимизации

- [Оптимизация 1]
- [Оптимизация 2]

### Проблемные места

#### [Проблема]
**Описание:** [В чём проблема]
**Решение:** [Как решили или планируем решить]

---

## Мониторинг БД

### Метрики

- **Активные соединения** — [норма]
- **Медленные запросы** — логируем запросы > [время]
- **Размер БД** — [текущий размер]

### Полезные команды

```sql
-- Размер БД
SELECT pg_size_pretty(pg_database_size('[dbname]'));

-- Размер таблиц
SELECT 
    tablename,
    pg_size_pretty(pg_total_relation_size(tablename::regclass)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(tablename::regclass) DESC;
```

---

## 📝 Как заполнять этот файл

### Для нового проекта:
1. Опиши AI какие сущности будут в проекте
2. Объясни связи между ними
3. Попроси: "Создай схему БД для моего проекта и заполни database.md"
4. AI создаст таблицы, индексы и связи

### При добавлении новой таблицы:
```
@.cursor/commands/update-docs.md Добавили таблицу [название], обнови database.md
```

### Советы:
- Добавляй индексы для всех внешних ключей
- Описывай связи между таблицами
- Добавляй примеры SQL запросов
- Обновляй ER-диаграмму при изменениях
- Документируй оптимизации

---

**Удали этот раздел "Как заполнять" после заполнения файла**
