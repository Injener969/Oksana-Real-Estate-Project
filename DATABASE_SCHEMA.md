# Database Schema Design: "ВАШ ЭКСПЕРТ"

## Database Engine Recommendation
- **Primary**: PostgreSQL (Real estate data complexity, relationships).
- **Secondary (Fast start)**: MongoDB (Flexible leads storage).

## Tables Structure

### 1. Таблица `Leads` (Заявки)
Хранит входящие запросы с формы.
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | ID заявки |
| `name` | VARCHAR(255) | NOT NULL | Имя клиента |
| `phone` | VARCHAR(20) | NOT NULL | Контактный телефон |
| `status` | VARCHAR(50) | DEFAULT 'NEW' | Статусы: NEW, IN_PROGRESS, COMPLETED |
| `metadata` | JSONB | OPTIONAL | Техн. данные (с какой страницы пришел) |
| `created_at` | TIMESTAMP | DEFAULT NOW() | Время создания |

### 2. Таблица `UserSession` (Клиентская сессия)
Для защиты от спама и аналитики.
| Column | Type | Description |
| :--- | :--- | :--- |
| `visitor_id` | STRING | Уникальный ID браузера |
| `last_submission` | TIMESTAMP | Время последней попытки |

## API Integration Plan
1. **POST** `/api/leads` -> Создает запись в таблице `Leads`.
2. **Webhook** -> После записи в БД отправляет уведомление Оксане в Telegram или на Yandex Почту.
