# NexusAPI - Production-Grade API Marketplace SaaS Platform

An enterprise-ready, full-stack API Marketplace SaaS platform built from scratch. NexusAPI empowers developers, API providers, and platform administrators to discover, test, monetize, and govern APIs within an intuitive, high-performance ecosystem.

---

## 🌟 Key Highlights & Architecture

- **Three Dedicated Role-Based Workspaces**:
  - **Consumer Portal**: Discover APIs, manage subscriptions, generate SHA-256 secure API keys, run test requests in a live playground, track quota usage, and view invoices.
  - **Provider Studio**: Publish APIs, configure endpoints, define tiered pricing plans, monitor active subscribers, track revenue splits, and ping API health.
  - **Admin Command Center**: Platform-wide KPIs, API approval & rejection queue, user suspension/management, category CRUD, financial ledger, complaint moderation, and platform settings.
- **Interactive API Playground**: Real-time HTTP request executor with custom headers, query parameters, JSON payload editor, millisecond latency measurement, and syntax-highlighted responses.
- **Live API Gateway & Rate Limiter**: Proxy gateway route (`/api/v1/gateway/:apiSlug/*`) with `x-api-key` validation, quota deduction, and automatic `429 Too Many Requests` rate limiting.
- **Zero-Friction Database Setup**: The backend connects to MongoDB if running locally (`mongodb://localhost:27017/api_marketplace`), and automatically falls back to an embedded in-memory MongoDB server if no local daemon is detected.
- **OpenAPI / Swagger Documentation**: Interactive API documentation generated and accessible at `http://localhost:5000/api-docs`.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18+ (tested on Node v20 & v26)
- **npm**: v9+

### 1. Install Dependencies
```bash
# In the root directory:
npm run install:all
```
*(Or install inside `backend` and `frontend` folders respectively with `npm install`)*

### 2. Seed Demo Data
Populate the database with demo users, 8 categories, 7 APIs with live endpoints, subscriptions, API keys, 80+ realistic usage logs, financial transactions, reviews, and reports:
```bash
npm run seed
```

### 3. Start Development Servers
Start both backend and frontend servers concurrently:
```bash
npm run dev
```
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **Swagger Docs**: [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

---

## 🔐 Demo Credentials

You can use the **1-Click Demo Fill Buttons** on the Login Page (`/login`), or enter these credentials manually:

| Role | Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@apimarket.com` | `Admin@123456` | Platform administration, approvals & finances |
| **API Provider** | `provider@apimarket.com` | `Provider@123456` | CloudTech Solutions (manages CloudDNS & SMS APIs) |
| **API Provider** | `ai_labs@apimarket.com` | `Provider@123456` | NeuralForge AI (manages DeepNLP & Vision APIs) |
| **API Consumer** | `consumer@apimarket.com` | `Consumer@123456` | Alex Johnson (has active subscriptions & API keys) |
| **API Consumer** | `sarah@apimarket.com` | `Consumer@123456` | Sarah Chen (subscriber & reviewer) |

---

## 🛠️ Tech Stack & Dependencies

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS, PostCSS, Lucide React icons
- **Data Visualization**: Recharts (interactive area charts, latency graphs, revenue trends)
- **Networking**: Axios with request/response JWT interceptors
- **Notifications**: React Hot Toast
- **Routing**: React Router v6 with declarative Protected Routes & RBAC

### Backend
- **Runtime**: Node.js & Express
- **Database / ODM**: MongoDB & Mongoose
- **Zero-Setup Database**: `mongodb-memory-server` (automatic fallback)
- **Security & Auth**: JSON Web Tokens (JWT), Bcrypt password hashing, SHA-256 API key hashing, Helmet, CORS, Express Rate Limit
- **API Documentation**: Swagger UI Express & Swagger JSDoc
- **Testing**: Jest & Supertest

---

## 🧪 Automated Testing

Run the full automated test suite covering authentication, API listing, gateway playground execution, and role authorization:
```bash
npm test
```
All 12 test suites are configured with in-memory DB isolation and run in band without external dependencies.

---

## 📂 Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection (with memory-server fallback) & Swagger
│   │   ├── controllers/     # Business logic for auth, APIs, playground, billing, admin, etc.
│   │   ├── middleware/      # JWT auth, RBAC authorization, error handling
│   │   ├── models/          # 15 Mongoose data models
│   │   ├── routes/          # RESTful route definitions
│   │   ├── seeds/           # Complete database seed datasets & generator
│   │   └── server.js        # Express application entry point
│   ├── tests/               # Jest automated test suites
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Common UI widgets, modals, charts, and playground
│   │   ├── context/         # AuthContext and NotificationContext
│   │   ├── pages/
│   │   │   ├── public/      # Landing Page, Marketplace, API Details
│   │   │   ├── auth/        # Login (with 1-click demo buttons) and Register
│   │   │   ├── consumer/    # Consumer Dashboard (Subscriptions, Keys, Usage, Billing, etc.)
│   │   │   ├── provider/    # Provider Studio (APIs, Form, Endpoints, Subscribers, Revenue, Health)
│   │   │   └── admin/       # Admin Console (Overview, Users, Approvals, Categories, Ledger, etc.)
│   │   ├── services/        # Axios client with interceptors
│   │   ├── App.jsx          # Declarative routing & guards
│   │   └── main.jsx         # Application root
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── package.json             # Root runner scripts
└── README.md
```

---

## 📄 License

Proprietary Software. All Rights Reserved. Designed and engineered for production enterprise SaaS scalability.