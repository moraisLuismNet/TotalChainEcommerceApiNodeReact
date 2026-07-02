# TotalChainEcommerceApiNodeReact

Full-stack e-commerce platform with an Express + TypeScript + Sequelize backend and a React 19 + Vite frontend, featuring Stripe payments, WhatsApp notifications via OpenWA, and Brevo transactional emails.

---

## Tech Stack

### Backend (`TotalChainEcommerceApiNode/`)
- **Runtime:** Node.js 20 + TypeScript
- **Framework:** Express
- **ORM:** Sequelize 6 (multi-dialect: PostgreSQL, MySQL, SQL Server, SQLite)
- **Auth:** JWT (bcryptjs + jsonwebtoken)
- **Workers:** Background polling for emails (5 min) and WhatsApp notifications (15 s)

### Frontend (`TotalChainEcommerceReact/`)
- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 8
- **Routing:** React Router v7 (lazy-loaded pages)
- **State:** Zustand with persistence (localStorage)
- **UI:** Bootstrap 5, PrimeIcons, Leaflet maps
- **Forms:** react-hook-form + zod

---

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local dev)
- npm

### One-Command Start (Docker)
```bash
docker compose up -d --build
```

This starts three containers:
| Service | Port |
|---|---|
| Backend API | `localhost:5000` |
| Frontend (nginx) | `localhost:4200` |
| PostgreSQL | `localhost:5432` |

**After first start, run migrations and seed:**
```bash
docker exec totalchainecommerceapinodereact-totalchainecommerceapi-1 sh -c 'NODE_OPTIONS="-r ts-node/register" npx sequelize-cli db:migrate'
docker exec totalchainecommerceapinodereact-totalchainecommerceapi-1 sh -c 'npx ts-node --transpile-only src/database/seeders/seed.ts'
docker compose restart totalchainecommerceapi
```

### Or locally (without Docker)

**Backend:**
```bash
cd TotalChainEcommerceApiNode
npm install
npm run migrate
npm run seed:custom
npm run dev        # ts-node-dev with hot reload, port 5000
```

**Frontend:**
```bash
cd TotalChainEcommerceReact
npm install
npm run dev        # Vite dev server, port 5173
```

---

## Default Credentials

| Role | Email | Password |
|---|---|---|
| Admin | `ADMIN@gmail.com` | `123456` |
| User | (register via UI) | (set during registration) |

---

## Services

| Service | Technology | Purpose |
|---|---|---|
| Stripe | API + Checkout Sessions | Payment processing |
| OpenWA | Self-hosted NestJS gateway | WhatsApp messaging via whatsapp-web.js |
| Brevo (Sendinblue) | Transactional API | Email delivery |
| PostgreSQL | Database | Primary data store |
| Leaflet + OSM | OpenStreetMap tiles | Shipment tracking maps |

---

## Frontend Pages

### Public
- `/login`, `/register` — Auth pages
- `/list-categories` — Browse categories
- `/list-subcategories/:categoryId` — Browse subcategories
- `/list-references/:subCategoryId` — Browse references
- `/list-products/:subCategoryId` / `/all-products` — Browse products
- `/payment` — Checkout
- `/payment/success`, `/payment/cancel` — Stripe redirect pages

### Authenticated (User)
- `/cart-details` — Shopping cart
- `/orders` — Order history
- `/my-shipments` — Shipment tracking with live map

### Admin
- `/categories`, `/subcategories`, `/references`, `/products` — CRUD management
- `/carts` — Browse all carts
- `/admin-orders` — All orders
- `/users` — User management
- `/audit-logs` — Activity audit trail
- `/kardex` — Inventory kardex
- `/messages` — WhatsApp gateway status + QR linking
- `/mails` — Email queue log
- `/shipments` — All shipments with map tracking

---

## API Endpoints

All routes are mounted under `/api` and documented via Swagger at `http://localhost:5000/api-docs`.

| Group | Endpoints | Auth |
|---|---|---|
| `/api/auth` | Login, register, profile, refresh token | Mixed |
| `/api/users` | CRUD users | Admin |
| `/api/categories` | CRUD categories | Mixed |
| `/api/subcategories` | CRUD subcategories | Mixed |
| `/api/references` | CRUD references | Mixed |
| `/api/products` | CRUD products, search, sort, stock update | Mixed |
| `/api/carts` | Cart CRUD, add/remove items, checkout | User |
| `/api/cart-details` | Cart details by email, add/remove items | User |
| `/api/orders` | Order management | User + Admin |
| `/api/payments` | Stripe checkout session + webhook | Mixed |
| `/api/shipments` | Shipment CRUD + tracking | User + Admin |
| `/api/kardex` | Inventory movements | Admin |
| `/api/stocks` | Stock management | Admin |
| `/api/auditlogs` | Audit trail | Admin |
| `/api/mails` | Email queue | Admin |
| `/api/messages` | WhatsApp notification queue + QR linking | Admin |
| `/api/images` | Image upload | Admin |

---

## Project Structure

```
TotalChainEcommerceApiNodeReact/
├── docker-compose.yml          # Orchestrates all containers
├── start.sh                    # Convenience startup script
├── TotalChainEcommerceApiNode/ # Backend (Express + TypeScript)
│   ├── src/
│   │   ├── api/
│   │   │   ├── controllers/    # Route handlers
│   │   │   ├── middleware/     # auth, error, rate-limit
│   │   │   └── routes/        # Route definitions + Swagger JSDoc
│   │   ├── core/
│   │   │   ├── config/        # DB, Swagger, email, Stripe config
│   │   │   ├── dtos/          # DTO interfaces + mappers
│   │   │   └── helpers/       # ResponseHelper
│   │   ├── database/
│   │   │   ├── models/        # Sequelize models + associations
│   │   │   ├── migrations/    # 015 numbered migrations
│   │   │   ├── repositories/  # Raw SQL + base CRUD
│   │   │   └── seeders/       # Custom seed script
│   │   └── services/          # Business logic + workers
│   └── .env                   # Environment variables
├── TotalChainEcommerceReact/   # Frontend (React 19 + Vite)
│   └── src/
│       ├── pages/             # shop/ (user) + admin/ pages
│       ├── components/        # Layout, common components
│       ├── services/          # API service calls
│       ├── stores/            # Zustand stores (auth, cart)
│       ├── utils/             # FetchAPI, api-mapper
│       └── interfaces/        # TypeScript interfaces
└── OpenWA/                    # WhatsApp gateway (NestJS)
```

---

## External Integrations

### Stripe (Payments)
- Checkout Sessions API for payment processing
- Webhook endpoint for `checkout.session.completed` events
- On completion: creates order + shipment + sends notifications
- Config via `.env`: `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_SUCCESS_URL`, `STRIPE_CANCEL_URL`
- Uses Stripe test mode (`sk_test_...` / `pk_test_...`)

### OpenWA (WhatsApp)
- Self-hosted NestJS gateway at `http://localhost:2785`
- Uses `whatsapp-web.js` with Puppeteer + Chromium
- QR code linking via `/api/messages/link` endpoint
- Delivery status notifications scheduled via `NotificationQueue` table
- Background worker polls every 15 seconds and sends pending messages
- Config via `.env`: `OPENWA_BASE_URL`, `OPENWA_API_KEY`, `OPENWA_SESSION_ID`

### Brevo / Sendinblue (Email)
- Transactional email API for order confirmations, low-stock alerts, delivery updates
- Immediate send with fallback to queued retry via `EmailQueue` table
- Background worker polls every 5 minutes for unsent emails
- Low-stock alert threshold: `MinStock` field on products
- Config via `.env`: `EMAIL_BREVO_API_KEY`, `EMAIL_FROM_EMAIL`, `EMAIL_FROM_NAME`, `EMAIL_ADMIN_EMAIL`

---

## Database

### Default (PostgreSQL)

<kbd>
  <img src="TotalChainEcommerceApiNode/img/TotalChainEcommerce.png" width="50%" alt="TotalChainEcommerce">
</kbd>

### Supported Providers
The ORM supports PostgreSQL (default), MySQL, SQL Server, and SQLite via the `DB_PROVIDER` env var. Connection strings are semicolon-delimited key=value pairs parsed by the application.

### Key Schema Patterns
- **String PKs** with prefixes: `cat1`, `sub1`, `ref1`, `prod1`, `stk1` — generated by `ORDER BY LENGTH("Id") DESC, "Id" DESC LIMIT 1`
- **Integer auto-increment PKs:** Cart, CartDetail, Order, OrderDetail, Shipment, AuditLog, EmailQueue, NotificationQueue
- **No global timestamps** — models opt in individually with `CreatedAt`/`UpdatedAt`

---

## Security

- JWT-based authentication with Bearer token or cookie
- Role-based access: `"Admin"` or `"User"`
- Rate limiting: 100 requests/min per IP (in-memory)
- Password hashing via bcryptjs
- All admin routes protected by `authMiddleware("Admin")`
- Stripe webhook signature verification
- CORS configured in `.env`

---

## Local Development

### Backend
```bash
cd TotalChainEcommerceApiNode
npm install
# Edit .env with your DB credentials
npm run dev   # ts-node-dev --respawn, hot reload on port 5000
```

### Frontend
```bash
cd TotalChainEcommerceReact
npm install
npm run dev   # Vite dev server on port 5173, proxies /api to localhost:5000
```

---

## Environment Variables (Docker)

Key variables set in `docker-compose.yml`:

| Variable | Value |
|---|---|
| `DB_HOST` | `postgres` |
| `DB_POSTGRESQL_CONNECTION` | `Host=postgres;Database=TotalChainEcommerce;Username=postgres;Password=root;Port=5432` |
| `OPENWA_BASE_URL` | `http://host.docker.internal:2785/api` |
| `STRIPE_SUCCESS_URL` | `http://localhost:4200/payment/success` |
| `STRIPE_CANCEL_URL` | `http://localhost:4200/payment/cancel` |

Full configuration in `TotalChainEcommerceApiNode/.env`.

---

## Screenshots

### Backend (Swagger)

<img src="TotalChainEcommerceApiNode/img/01.png" width="90%" alt="TotalChainEcommerceApiNode_01">
<img src="TotalChainEcommerceApiNode/img/02.png" width="90%" alt="TotalChainEcommerceApiNode_02">
<img src="TotalChainEcommerceApiNode/img/03.png" width="90%" alt="TotalChainEcommerceApiNode_03">
<img src="TotalChainEcommerceApiNode/img/04.png" width="90%" alt="TotalChainEcommerceApiNode_04">
<img src="TotalChainEcommerceApiNode/img/05.png" width="90%" alt="TotalChainEcommerceApiNode_05">


### Frontend

| | | |
| :---: | :---: | :---: |
| <kbd><img src="TotalChainEcommerceReact/img/01.png" width="60%" height="90%" alt="01"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/02.png" width="60%" height="90%" alt="02"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/03.png" width="90%" height="90%" alt="03"></kbd> |
| <kbd><img src="TotalChainEcommerceReact/img/04.png" width="80%" height="90%" alt="04"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/05.png" width="60%" height="90%" alt="05"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/06.png" width="90%" height="90%" alt="06"></kbd> |
| <kbd><img src="TotalChainEcommerceReact/img/07.png" width="90%" height="90%" alt="07"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/08.png" width="60%" height="90%" alt="08"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/09.png" width="90%" height="90%" alt="09"></kbd> |
| <kbd><img src="TotalChainEcommerceReact/img/10.png" width="90%" height="90%" alt="10"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/11.png" width="90%" height="90%" alt="11"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/12.png" width="60%" height="90%" alt="12"></kbd> |
| <kbd><img src="TotalChainEcommerceReact/img/13.png" width="90%" height="90%" alt="13"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/14.png" width="90%" height="90%" alt="14"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/15.png" width="60%" height="90%" alt="15"></kbd> |
| <kbd><img src="TotalChainEcommerceReact/img/16.png" width="90%" height="90%" alt="16"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/17.png" width="90%" height="90%" alt="17"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/18.png" width="60%" height="90%" alt="18"></kbd> |
| <kbd><img src="TotalChainEcommerceReact/img/19.png" width="90%" height="90%" alt="19"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/20.png" width="90%" height="90%" alt="20"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/21.png" width="60%" height="90%" alt="21"></kbd> |
| <kbd><img src="TotalChainEcommerceReact/img/22.png" width="90%" height="90%" alt="22"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/23.png" width="90%" height="90%" alt="23"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/24.png" width="60%" height="90%" alt="24"></kbd> |
| <kbd><img src="TotalChainEcommerceReact/img/25.png" width="90%" height="90%" alt="25"></kbd> | <kbd><img src="TotalChainEcommerceReact/img/26.png" width="90%" height="90%" alt="26"></kbd> | 

---

## Links

- [Frontend Documentation](TotalChainEcommerceReact/README.md)
- [Backend Documentation](TotalChainEcommerceApiNode/README.md)
- [OpenWA Gateway](https://github.com/rmyndharis/OpenWA)
- [DeepWiki Project Page](https://deepwiki.com/moraisLuismNet/TotalChainEcommerceApiNodeReact)

---

Developed by [moraisLuismNet](https://github.com/moraisLuismNet)
