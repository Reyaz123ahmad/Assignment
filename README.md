# 📚 ReputeAI Backend - Complete README.md

```markdown
# 🚀 ReputeAI Backend

ReputeAI is a **customer review management system** that helps businesses automatically collect Google Reviews from their customers via WhatsApp messages.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Live Demo](#-live-demo)
- [API Documentation](#-api-documentation)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the Server](#running-the-server)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [Background Jobs](#-background-jobs)
- [Deployment](#-deployment)
  - [Deploy on Render](#deploy-on-render)
- [Testing](#-testing)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

- ✅ **Business Registration & Authentication** - JWT-based authentication
- ✅ **Customer Management** - Add, view, and cancel customers
- ✅ **WhatsApp Integration** - Automatic review requests via WhatsApp
- ✅ **Scheduled Messages** - Send review requests after configurable time
- ✅ **Real-time Stats** - Dashboard statistics for business owners
- ✅ **Background Jobs** - Automated message processing every 5 minutes
- ✅ **Row Level Security (RLS)** - Secure data isolation between businesses
- ✅ **Error Handling** - Comprehensive error handling and logging
- ✅ **Deployment Ready** - Optimized for Render.com deployment

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **Supabase** | PostgreSQL database + Authentication |
| **JSON Web Tokens (JWT)** | Authentication |
| **bcrypt** | Password hashing |
| **node-cron** | Background job scheduling |
| **CORS** | Cross-origin resource sharing |

---

## 🌐 Live Demo

**API URL:** https://assignment-q73k.onrender.com

| Endpoint | URL |
|----------|-----|
| Health Check | https://assignment-q73k.onrender.com/health |
| Register Business | https://assignment-q73k.onrender.com/api/business/register |
| Login | https://assignment-q73k.onrender.com/api/business/login |
| Add Customer | https://assignment-q73k.onrender.com/api/customer |
| Get Customers | https://assignment-q73k.onrender.com/api/customers |
| Get Stats | https://assignment-q73k.onrender.com/api/stats |

---

## 📚 API Documentation

### Authentication Endpoints

#### 1. Register Business
```http
POST /api/business/register
```

**Request Body:**
```json
{
  "name": "My Business",
  "email": "business@email.com",
  "password": "password123"
}
```

**Response (201 Created):**
```json
{
  "message": "Business registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### 2. Login
```http
POST /api/business/login
```

**Request Body:**
```json
{
  "email": "business@email.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "business": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "business@email.com",
    "name": "My Business"
  }
}
```

---

### Customer Endpoints (Protected - Requires JWT)

#### 3. Add Customer
```http
POST /api/customer
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "John Doe",
  "whatsapp_number": "9876543210",
  "sale_amount": 1500
}
```

**Response (201 Created):**
```json
{
  "id": "uuid",
  "business_id": "uuid",
  "name": "John Doe",
  "whatsapp_number": "9876543210",
  "sale_amount": 1500,
  "status": "pending",
  "scheduled_time": "2026-07-30T17:45:00.000Z",
  "created_at": "2026-07-30T17:43:00.000Z"
}
```

#### 4. Get All Customers
```http
GET /api/customers?status=pending
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
[
  {
    "id": "uuid",
    "name": "John Doe",
    "whatsapp_number": "9876543210",
    "sale_amount": 1500,
    "status": "pending",
    "minutes_remaining": 2
  }
]
```

#### 5. Cancel Customer
```http
PATCH /api/customer/:id/cancel
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "id": "uuid",
  "status": "cancelled",
  "cancelled_at": "2026-07-30T17:45:00.000Z"
}
```

---

### Stats Endpoint (Protected)

#### 6. Get Business Stats
```http
GET /api/stats
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
{
  "total_customers_this_month": 45,
  "pending": 12,
  "sent": 28,
  "cancelled": 5,
  "total_sale_amount_this_month": 67500,
  "average_sale_amount": 1500
}
```

---

### Health Check

#### 7. Health Check
```http
GET /health
```

**Response (200 OK):**
```json
{
  "status": "ok",
  "timestamp": "2026-07-30T17:45:00.000Z",
  "service": "ReputeAI API"
}
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account (free tier works)

### Installation

```bash
# Clone the repository
git clone https://github.com/Reyaz123ahmad/Assignment.git
cd assignment_task

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your credentials
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key

# Server Configuration
PORT=3000
NODE_ENV=development

# WATI API (Optional - for real WhatsApp integration)
WATI_API_URL=https://live-server.wati.io/api/v1
WATI_API_KEY=your_wati_api_key
```

**Note:** In production, use `SUPABASE_SERVICE_ROLE_KEY` (not ANON key) for admin operations to bypass RLS.

### Running the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start

# The server will start at http://localhost:3000
```

---

## 📁 Project Structure

```
assignment_task/
├── src/
│   ├── config/
│   │   └── supabase.js          # Supabase client configuration
│   ├── controllers/
│   │   ├── businessController.js # Auth endpoints
│   │   ├── customerController.js # Customer CRUD
│   │   └── statsController.js    # Statistics endpoint
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication
│   │   └── errorHandler.js      # Error handling middleware
│   ├── routes/
│   │   ├── businessRoutes.js    # Auth routes
│   │   ├── customerRoutes.js    # Customer routes
│   │   └── statsRoutes.js       # Stats routes
│   ├── services/
│   │   └── backgroundJob.js     # Cron job for WhatsApp messages
│   └── utils/
│       ├── validators.js        # Input validation
│       └── helpers.js           # Helper functions
├── supabase/
│   └── migrations/
│       └── 001_create_tables.sql # Database schema
├── .env                         # Environment variables
├── .gitignore
├── package.json
├── server.js                    # Entry point
└── README.md
```

---

## 🗄️ Database Schema

### Businesses Table
```sql
CREATE TABLE businesses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

### Customers Table
```sql
CREATE TABLE customers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  sale_amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, sent, cancelled
  scheduled_time TIMESTAMPTZ NOT NULL,
  sent_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

### RLS Policies
```sql
-- Enable RLS
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

-- Businesses can only see their own data
CREATE POLICY "Businesses can view own data" ON customers
  FOR SELECT USING (auth.uid() = business_id);
```

---

## 🔄 Background Jobs

The system runs a **cron job every 5 minutes** that:

1. Fetches all pending customers where `scheduled_time <= now()`
2. Sends WhatsApp messages to each customer
3. Updates status to `sent` on success
4. Logs failures but continues processing

**Note:** The job will NOT stop if a single customer fails (continues with next).

---

## 🚀 Deployment

### Deploy on Render

1. **Push code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Create a Web Service on Render:**
   - Connect your GitHub repository
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Environment Variables: Add all from `.env`

3. **Root Directory:** Keep it **empty** (`./`) since your project files are at root level.

4. **Deploy:** Render will automatically build and deploy.

5. **Your API will be live at:** `https://your-service-name.onrender.com`

### Deploy on Railway / Heroku

- **Build Command:** `npm install`
- **Start Command:** `node server.js`
- **Environment Variables:** Same as Render

---

## 🧪 Testing

### Test with cURL

```bash
# Health Check
curl https://assignment-q73k.onrender.com/health

# Register Business
curl -X POST https://assignment-q73k.onrender.com/api/business/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Business",
    "email": "test@business.com",
    "password": "password123"
  }'

# Login
curl -X POST https://assignment-q73k.onrender.com/api/business/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@business.com",
    "password": "password123"
  }'

# Add Customer (Replace TOKEN with actual token)
curl -X POST https://assignment-q73k.onrender.com/api/customer \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "whatsapp_number": "9876543210",
    "sale_amount": 1500
  }'
```

### Test with Postman

Import the collection:
```json
{
  "info": {
    "name": "ReputeAI API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Register",
      "request": {
        "method": "POST",
        "url": "{{base_url}}/api/business/register",
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"Test\",\"email\":\"test@test.com\",\"password\":\"password123\"}"
        }
      }
    }
  ]
}
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Reyaz Ahmad**
- GitHub: [@Reyaz123ahmad](https://github.com/Reyaz123ahmad)
- Email: reyaz40544@gmail.com

---

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) - Backend as a Service
- [Express.js](https://expressjs.com) - Web framework
- [Render](https://render.com) - Hosting platform

---

## 📝 Changelog

### v1.0.0 (2026-07-30)
- ✅ Initial release
- ✅ Business registration and login
- ✅ Customer management
- ✅ WhatsApp message scheduling
- ✅ Background job processing
- ✅ Statistics dashboard
- ✅ Deployed on Render

---

## 🎯 Future Enhancements

- [ ] Email notifications
- [ ] Payment integration
- [ ] Advanced analytics
- [ ] Bulk customer import
- [ ] Custom message templates
- [ ] Multi-language support

---

**Made with ❤️ by ReputeAI Team**

**Happy Coding! 🚀**
```