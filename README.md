# Cartiqo - Modern E-Commerce Platform

A fully functional full-stack e-commerce web application built with Next.js 16, featuring product management, real-time analytics, and a premium glassmorphism UI with lime-green accents.

**Live Demo:** [https://ecommerce-next-js-black.vercel.app/](https://ecommerce-next-js-black.vercel.app/)

**Created:** October 2025  
**Last Updated:** December 23, 2025  
**Current Version:** 2.0.0  
**Developer:** Vinod Mali

---

## Features

### Demo Account
**Email:** `usethistologin@gmail.com`  
**Password:** `usethispassword`

Use this account to explore all features including the admin panel. While you can create your own account, the demo account provides immediate access to test the complete application.

### Main Features
- Product browsing with search, filtering, and pagination
- User authentication with JWT (signup, login, email verification, password reset)
- Admin panel for product management (CRUD operations, inventory tracking)
- Real-time analytics dashboard with charts
- Responsive design with glassmorphism UI
- MongoDB database integration
- Professional email notifications via Resend

---

## Tech Stack

**Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4  
**Backend:** Next.js API Routes, MongoDB, Mongoose  
**Authentication:** JWT with jose, bcryptjs  
**Email:** Resend  
**Charts:** Recharts  
**Deployment:** Vercel

---

## Architecture

Different pages use optimized rendering strategies:

- **Home (`/`)** - SSG + Client interactivity for search/filtering
- **Product Pages (`/products/[slug]`)** - SSG + ISR (60s revalidation)
- **Recommendations (`/recommendations`)** - SSR + Client components
- **Dashboard (`/dashboard`)** - CSR for real-time analytics
- **Admin (`/admin`)** - CSR for interactive CRUD operations

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Resend account

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/vinodmali/Ecommerce-Next.js.git
   cd Shopping
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create `.env.local` file
   ```env
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_super_secret_jwt_key_here
   ADMIN_USER=admin
   ADMIN_PASS=your_secure_password
   RESEND_API_KEY=your_resend_api_key
   NEXT_PUBLIC_CONTACT_EMAIL=contact@yourdomain.com
   
   # Optional: Required only for running migration scripts
   # MIGRATION_SECRET=your_migration_secret_key
   ```

4. Run development server
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm run start
```

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_BASE_URL` | Application base URL | Yes |
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret key for JWT signing | Yes |
| `ADMIN_USER` | Admin panel username | Yes |
| `ADMIN_PASS` | Admin panel password | Yes |
| `RESEND_API_KEY` | Resend API key for emails | Yes |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact email address | No |
| `MIGRATION_SECRET` | Secret key for migration scripts (dev only) | No |

---

## Authentication & Sessions

- **Technology:** JWT stored in HTTP-only cookies
- **Session Duration:** 7 days
- **Password Hashing:** bcryptjs with 10 salt rounds
- **Email Verification:** Required before login
- **Password Reset:** Token-based with 1-hour expiry

### Protected Routes
- `/dashboard` - User authentication required
- `/admin` - Admin credentials required
- `/profile` - User authentication required

---

## Deployment

### Vercel

1. Push to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### MongoDB Atlas

1. Create cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Whitelist IPs (0.0.0.0/0 for all)
3. Copy connection string to `MONGODB_URI`

---

## Performance Optimizations

- Static generation with ISR for product pages
- Next.js automatic image optimization
- Route-based code splitting
- Database query optimization with Mongoose lean()
- Tailwind CSS for minimal CSS bundle
- CDN caching via Vercel

---

## License

Created by Vinod Mali as a demonstration of modern web development practices.

---

**Built with passion using Next.js, React, and modern web technologies.**
