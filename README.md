# Mejia Store - Microservices Frontend

Modern, professional, and responsive E-commerce interface built with Angular 21 and Tailwind CSS.

## 🚀 Key Features

- **Product Catalog:** Sleek product grid with image support and hover effects.
- **Smart Shopping Cart:** Persistent cart with real-time total calculation.
- **Inventory Management:** Complete dashboard for administrators to create, edit, and delete products.
- **Live Image Previews:** See product images instantly while creating or editing.
- **Order Tracking:** View order history and payment status.
- **Responsive Design:** Optimized for mobile, tablet, and desktop viewing.

## 🛠️ Technologies

- **Angular 21** (Standalone Components)
- **Tailwind CSS** (Modern Styling)
- **Lucide/Heroicons** (Iconography)
- **Nginx** (Production Deployment)

## 📦 Getting Started

### Prerequisites
- Node.js (v26 recommended)
- Angular CLI

### Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   ng serve
   ```
3. Navigate to `http://localhost:4200/`.

### Docker Deployment
The frontend is pre-configured to run with Docker:
```bash
docker build -t e-commerce-frontend .
docker run -p 4800:80 e-commerce-frontend
```

## 🔌 API Integration
The frontend communicates with the **API Gateway** via Nginx proxy (configured in `nginx.conf`).
- Base Path: `/api/`
- Target: `http://api-gateway:8080`

---
*Developed for the Microservices Ordinary Exam - June 2026*
