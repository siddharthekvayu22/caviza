# Caviza Backend API

## Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

## Required Services

| Service | Purpose | Free Tier |
|---------|---------|-----------|
| [MongoDB Atlas](https://cloud.mongodb.com) | Database | ✅ 512MB free |
| [Cloudinary](https://cloudinary.com) | Image uploads | ✅ 25GB free |
| [Razorpay](https://razorpay.com) | Payments | ✅ Test mode free |

## Run

```bash
# Create admin user first
npm run seed

# Start dev server
npm run dev

# Production
npm start
```

## API Endpoints

### Auth
| Method | Route | Access |
|--------|-------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET  | /api/auth/me | Private |
| PUT  | /api/auth/me | Private |
| PUT  | /api/auth/password | Private |

### Products
| Method | Route | Access |
|--------|-------|--------|
| GET    | /api/products | Public |
| GET    | /api/products/:id | Public |
| POST   | /api/products | Admin |
| PUT    | /api/products/:id | Admin |
| DELETE | /api/products/:id | Admin |
| POST   | /api/products/:id/reviews | Private |

### Orders
| Method | Route | Access |
|--------|-------|--------|
| POST | /api/orders | Private |
| POST | /api/orders/razorpay | Private |
| POST | /api/orders/:id/pay | Private |
| GET  | /api/orders/my | Private |
| GET  | /api/orders/:id | Private |

### Admin
| Method | Route | Access |
|--------|-------|--------|
| GET    | /api/admin/stats | Admin |
| GET    | /api/admin/orders | Admin |
| PUT    | /api/admin/orders/:id | Admin |
| GET    | /api/admin/users | Admin |
| DELETE | /api/admin/users/:id | Admin |

## Default Admin Login
```
Email:    admin@caviza.com
Password: Admin@123
```
(Change these in .env before production!)
