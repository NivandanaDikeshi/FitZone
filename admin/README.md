# FitZone Admin Panel

A modern, professional admin dashboard for the **FitZone Gym Management System**, built with Next.js 14, MongoDB, and Tailwind CSS.

---

## Features

- 🔐 **Secure Admin Authentication** — JWT-based login with httpOnly cookies
- 📊 **Dashboard** — Stats overview, monthly chart, recent messages feed
- 📩 **Contact Messages** — View, search, filter, paginate and delete contact submissions
- 👁️ **Message Detail View** — Full message with read/unread toggle and email reply
- 🛡️ **Route Protection** — Middleware-based auth guard on all admin routes
- 🎨 **Beautiful Dark UI** — Bebas Neue + DM Sans, orange accent, animated charts

---

## Tech Stack

| Category       | Technology                  |
|----------------|-----------------------------|
| Framework      | Next.js 14 (App Router)     |
| Language       | TypeScript                  |
| Database       | MongoDB + Mongoose          |
| Styling        | Tailwind CSS + CSS Variables|
| Authentication | JWT (jose) + httpOnly Cookies|
| Font           | Bebas Neue + DM Sans        |

---

## Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Edit the `.env.local` file:

```env
MONGODB_URI=mongodb://localhost:27017/fitzone
JWT_SECRET=your_strong_secret_here
ADMIN_EMAIL=admin@fitzone.com
ADMIN_PASSWORD=YourStrongPassword!
```

> ⚠️ Change the JWT_SECRET and admin credentials before deploying!

### 3. Start MongoDB

Make sure MongoDB is running locally, or use a cloud connection string.

### 4. Seed the admin user

```bash
# Start the dev server first
npm run dev
```

Then call the seed endpoint (only works in development):

```bash
curl -X POST http://localhost:3001/api/seed
```

Or visit `http://localhost:3001/api/seed` with a POST request.

### 5. Start the admin panel

```bash
npm run dev
```

Access the admin at: **http://localhost:3001**

Default login:
- Email: `admin@fitzone.com`
- Password: `Admin@FitZone2026`

---

## Folder Structure

```
fitzone-admin/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts       # POST /api/auth/login
│   │   │   ├── logout/route.ts      # POST /api/auth/logout
│   │   │   └── me/route.ts          # GET /api/auth/me
│   │   ├── contacts/
│   │   │   ├── route.ts             # GET /api/contacts
│   │   │   ├── [id]/route.ts        # GET/PATCH/DELETE /api/contacts/:id
│   │   │   └── stats/route.ts       # GET /api/contacts/stats
│   │   └── seed/route.ts            # POST /api/seed (dev only)
│   ├── login/
│   │   └── page.tsx                 # Login page
│   ├── dashboard/
│   │   └── page.tsx                 # Main dashboard
│   ├── contacts/
│   │   ├── page.tsx                 # Contacts list
│   │   └── [id]/page.tsx            # Contact detail
│   ├── globals.css                  # Global styles + CSS variables
│   └── layout.tsx                   # Root layout
├── components/
│   ├── Sidebar.tsx                  # Navigation sidebar
│   ├── TopBar.tsx                   # Page header
│   └── StatCard.tsx                 # Dashboard stat card
├── lib/
│   ├── mongodb.ts                   # MongoDB connection
│   ├── auth.ts                      # JWT sign/verify utilities
│   └── models/
│       ├── Admin.ts                 # Admin mongoose schema
│       └── Contact.ts               # Contact mongoose schema
├── middleware.ts                    # Route protection
├── .env.local                       # Environment variables
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| POST | `/api/auth/logout` | Admin logout |
| GET | `/api/auth/me` | Get current admin |
| GET | `/api/contacts` | List contacts (paginated, filterable) |
| GET | `/api/contacts/:id` | Get single contact (marks as read) |
| PATCH | `/api/contacts/:id` | Update contact status |
| DELETE | `/api/contacts/:id` | Delete contact |
| GET | `/api/contacts/stats` | Dashboard statistics |
| POST | `/api/seed` | Seed admin (dev only) |

---

## Connecting to the Client Website

The admin panel connects to the same MongoDB database as your client-side FitZone website.

Make sure both projects use the **same `MONGODB_URI`** and the same database name (`fitzone`).

When a visitor submits a contact form on the client side, the data is saved to the `contacts` MongoDB collection, and it will immediately appear in this admin panel.

---

## Production Deployment

```bash
npm run build
npm start
```

> Always change `JWT_SECRET`, admin credentials, and set `NODE_ENV=production` before deploying!
