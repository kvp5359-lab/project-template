# ⚠️ ВНИМАНИЕ: Это пример spec-файла

Этот файл демонстрирует **формат и структуру** spec-файла на конкретном примере.
Используйте его как образец для создания своих spec-файлов в реальных проектах.

**Это НЕ реальный проект** — это шаблон-пример для понимания формата.

---

# Tech Spec: User Registration with Email Verification

## Goal (Цель)
Implement user registration feature with email verification to ensure valid email addresses and prevent spam registrations.

## Solution (Решение)
Users will register with email and password. After registration, they receive a verification email with a token. They must click the link to activate their account. Unverified accounts cannot log in.

## Architecture (Архитектура)
- **Backend API** handles registration and verification
- **Email service** sends verification emails
- **Database** stores users and verification tokens
- **Frontend** provides registration form and verification page

### What we're modifying (Что изменяем)
- `src/models/user.py`: Add User model with email verification fields
- `src/services/auth_service.py`: Registration and verification logic
- `src/services/email_service.py`: Email sending functionality
- `src/api/routes/auth.py`: Registration and verification endpoints
- `src/config.py`: Add email service configuration
- `.env.example`: Document email configuration variables
- `tests/unit/test_auth_service.py`: Tests for registration and verification

### How it works (Как это работает)
**Registration Flow:**
1. User submits email and password
2. Backend validates input (email format, password strength)
3. Check if email already exists
4. Hash password and create user with `is_verified=False`
5. Generate unique verification token (UUID)
6. Save token to database with expiration (24 hours)
7. Send verification email with link containing token
8. Return success response

**Verification Flow:**
1. User clicks link in email with token
2. Backend receives token
3. Check if token exists and not expired
4. Mark user as verified (`is_verified=True`)
5. Delete verification token
6. Redirect to login page or auto-login

**Login Flow:**
1. User tries to log in
2. Check if `is_verified=True`
3. If not verified, reject login and offer to resend email
4. If verified, proceed with login

## Implementation Steps (Шаги реализации)

### Step 1: Create User model
**File:** `src/models/user.py`

**What to do:**
- Create User model with fields: `id`, `email`, `password_hash`, `is_verified`, `created_at`, `updated_at`
- Create VerificationToken model with fields: `id`, `user_id`, `token`, `expires_at`, `created_at`
- Add unique constraint on `email`
- Add foreign key relationship between VerificationToken and User

**Acceptance Criteria:**
- [ ] User model created with all required fields
- [ ] VerificationToken model created
- [ ] Email field has unique constraint
- [ ] Password is hashed (bcrypt or argon2)
- [ ] Foreign key relationship set up correctly

### Step 2: Create email service
**File:** `src/services/email_service.py`

**What to do:**
- Create `EmailService` class
- Add `send_verification_email(email: str, token: str)` method
- Use environment variables for SMTP configuration
- Generate verification link: `{BASE_URL}/verify?token={token}`
- Create HTML email template with verification link

**Acceptance Criteria:**
- [ ] EmailService class created
- [ ] Can send emails via SMTP
- [ ] Verification email contains clickable link
- [ ] Email template looks professional
- [ ] Handles SMTP errors gracefully

### Step 3: Create auth service
**File:** `src/services/auth_service.py`

**What to do:**
- Create `AuthService` class
- Add `register_user(email: str, password: str)` method:
  - Validate email format
  - Check password strength (min 8 chars, mixed case, numbers)
  - Check if email exists
  - Hash password
  - Create user with `is_verified=False`
  - Generate verification token (UUID)
  - Save token with 24h expiration
  - Send verification email
- Add `verify_email(token: str)` method:
  - Find token in database
  - Check if not expired
  - Mark user as verified
  - Delete token
- Add `resend_verification(email: str)` method

**Acceptance Criteria:**
- [ ] Registration validates email format
- [ ] Registration checks password strength
- [ ] Registration rejects duplicate emails
- [ ] Verification token generated and saved
- [ ] Verification email sent successfully
- [ ] Email verification works correctly
- [ ] Expired tokens are rejected
- [ ] Can resend verification email

### Step 4: Create API endpoints
**File:** `src/api/routes/auth.py`

**What to do:**
- Add `POST /api/auth/register` endpoint:
  - Request body: `{"email": "...", "password": "..."}`
  - Response: `{"success": true, "message": "Check your email"}`
  - Error responses for validation failures
- Add `GET /api/auth/verify?token=xxx` endpoint:
  - Verify token and mark user as verified
  - Response: redirect to login page or JSON success
- Add `POST /api/auth/resend-verification` endpoint:
  - Request body: `{"email": "..."}`
  - Resend verification email

**Acceptance Criteria:**
- [ ] Registration endpoint works and returns correct responses
- [ ] Verification endpoint validates tokens correctly
- [ ] Resend endpoint works for unverified users
- [ ] Error responses have proper status codes (400, 409, etc.)
- [ ] All endpoints have proper logging

### Step 5: Update login to check verification
**File:** `src/services/auth_service.py`

**What to do:**
- Update `login(email: str, password: str)` method:
  - After password check, verify `is_verified=True`
  - If not verified, return error: `{"error": "EMAIL_NOT_VERIFIED", "message": "Please verify your email"}`

**Acceptance Criteria:**
- [ ] Login rejects unverified users
- [ ] Error message is clear and helpful
- [ ] Verified users can log in normally

### Step 6: Update config and environment
**File:** `src/config.py`, `.env.example`

**What to do:**
- Add to config.py:
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`
  - `BASE_URL` (for verification links)
  - `VERIFICATION_TOKEN_EXPIRY` (default: 24 hours)
- Update `.env.example` with email configuration template

**Acceptance Criteria:**
- [ ] All email configuration variables added
- [ ] .env.example documented with comments
- [ ] Config loads from environment correctly

### Step 7: Write tests
**File:** `tests/unit/test_auth_service.py`, `tests/unit/test_email_service.py`

**What to do:**
- Test registration:
  - Successful registration
  - Duplicate email rejection
  - Invalid email format
  - Weak password rejection
- Test email verification:
  - Valid token verification
  - Expired token rejection
  - Invalid token rejection
- Test email sending (with mocks)
- Test login with unverified account

**Acceptance Criteria:**
- [ ] All registration scenarios tested
- [ ] All verification scenarios tested
- [ ] Email service mocked properly
- [ ] Tests pass successfully
- [ ] Edge cases covered

## Testing (Тестирование)

### Тесты для новых функций
**⚠️ ОБЯЗАТЕЛЬНО:** Для каждой новой функции должны быть написаны тесты.

#### Что нужно протестировать:
- [ ] `register_user()`: успешная регистрация, дубликат email, валидация
- [ ] `verify_email()`: успешная верификация, просроченный токен, невалидный токен
- [ ] `send_verification_email()`: отправка email с правильным содержимым
- [ ] `login()`: проверка `is_verified` перед авторизацией
- [ ] `resend_verification()`: повторная отправка email

#### Файлы с тестами:
- `tests/unit/test_auth_service.py`
- `tests/unit/test_email_service.py`
- `tests/integration/test_registration_flow.py` (опционально)

#### Как запустить тесты:
```bash
# Python
pytest tests/

# Node.js
npm test
```

### Ручное тестирование
- [ ] Регистрация с валидным email
- [ ] Попытка регистрации с существующим email
- [ ] Проверка получения email
- [ ] Клик по ссылке верификации
- [ ] Попытка входа до верификации
- [ ] Успешный вход после верификации
- [ ] Повторная отправка email верификации

## Logging (Логирование)

**⚠️ ОБЯЗАТЕЛЬНО:** Добавь логирование для всех важных функций.

### Что нужно логировать:
- [ ] `register_user()`: вход (email), выход (success/error), ошибки
- [ ] `verify_email()`: вход (token), результат верификации, ошибки
- [ ] `send_verification_email()`: попытка отправки, успех/ошибка SMTP
- [ ] `login()`: попытка входа неверифицированным пользователем
- [ ] `resend_verification()`: повторная отправка email

### Уровни логирования:
- **INFO** — успешная регистрация, верификация, отправка email
- **WARNING** — попытка дубликата, просроченный токен
- **ERROR** — ошибки SMTP, ошибки БД, невалидные данные

### Примеры:
```python
logger.info(f"User registered: {email}")
logger.info(f"Verification email sent to: {email}")
logger.warning(f"Registration attempt with existing email: {email}")
logger.error(f"Failed to send verification email to {email}: {error}", exc_info=True)
logger.info(f"Email verified successfully: {email}")
logger.warning(f"Login attempt with unverified email: {email}")
```

## Security Considerations (Безопасность)

- **Password hashing**: Use bcrypt or argon2 (never store plain passwords)
- **Token generation**: Use cryptographically secure random (UUID4 or secrets module)
- **Token expiration**: 24 hours (configurable)
- **Rate limiting**: Limit registration attempts per IP (prevent spam)
- **Email validation**: Use proper regex or library (e.g., `email-validator`)
- **SQL injection prevention**: Use ORM or parameterized queries
- **SMTP credentials**: Store in environment variables, never in code

## Rollback Plan (План отката)

1. Remove or disable registration endpoint
2. Revert database migrations (drop User and VerificationToken tables)
3. Remove email service configuration
4. Restore previous authentication logic
5. Clear any queued verification emails

## Future Enhancements (Будущие улучшения)

- Password reset via email
- OAuth registration (Google, GitHub)
- Two-factor authentication (2FA)
- Email change verification
- Account deletion


