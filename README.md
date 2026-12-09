# SIAD Mess — E-Commerce Web Application

**SIAD Mess** is a modern, responsive, conversion-focused e-commerce web platform built for campus dining, artisan café & bakery treats, and studio lifestyle gear.

---

## ⚡ Instant Quick Access (Zero Setup Required)

You can launch and interact with the full application right now in any web browser without running any terminal installations:

1. **Open File Directly in Browser:**
   - Double-click or open the following file in Chrome, Edge, or Brave:
     ```
     C:\Users\ad14h\.gemini\antigravity\scratch\siad-mess\standalone-preview\index.html
     ```
   - **File URL:** [index.html](file:///C:/Users/ad14h/.gemini/antigravity/scratch/siad-mess/standalone-preview/index.html)

2. **Or Launch via PowerShell:**
   ```powershell
   Start-Process "C:\Users\ad14h\.gemini\antigravity\scratch\siad-mess\standalone-preview\index.html"
   ```

---

## 🏗️ Architecture & Tech Stack

| Layer | Technology | Details |
|---|---|---|
| **Frontend** | React 18 + Vite + Tailwind CSS | Responsive mobile & desktop UX, Lucide icons, touch-friendly tap targets |
| **State Management** | React Context API | `AuthContext`, `CartContext`, `ProductContext`, `ToastContext` |
| **Backend** | Spring Boot 3.3.0 (Java 17/21) | RESTful API, Spring Security 6, JWT Authentication, JPA/Hibernate |
| **Database** | PostgreSQL + Embedded H2 Fallback | Ready for dedicated PostgreSQL (`siad_mess_db`) with automatic in-memory H2 dev profile |
| **Payments** | Razorpay SDK | Razorpay order creation, signature verification, and sandbox checkout simulator |

---

## 📂 Project Directory Structure

```
C:\Users\ad14h\.gemini\antigravity\scratch\siad-mess\
├── standalone-preview/
│   └── index.html                # Instant zero-install interactive browser preview
├── frontend/                     # Full React + Vite application
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── context/              # Auth, Cart, Product, Toast contexts
│       ├── components/
│       │   ├── common/           # Navbar, MobileBottomNav, Footer, SearchAutocomplete
│       │   ├── cart/             # CartDrawer, CartItem
│       │   ├── product/          # ProductCard, ProductGrid, FilterSidebar, Gallery, Reviews
│       │   └── admin/            # ProductFormModal
│       ├── pages/                # Home, Catalog, PDP, Cart, Checkout, Confirmation, Auth, Account, Admin
│       ├── services/             # api.js, razorpay.js, mockData.js (15 seed products)
│       └── utils/                # formatters.js, constants.js
└── backend/                      # Spring Boot 3 REST API & Database
    ├── pom.xml
    ├── mvnw.cmd
    └── src/main/
        ├── java/com/siadmess/
        │   ├── SiadMessApplication.java
        │   ├── config/           # SecurityConfig (CORS, JWT), RazorpayConfig
        │   ├── controller/       # Auth, Product, Order, Payment, Admin controllers
        │   ├── dto/              # AuthDTOs, OrderDTOs, PaymentDTOs, ProductDTOs
        │   ├── model/            # Product, Category, Variant, Order, User, Review, Address
        │   ├── repository/       # Spring Data JPA repositories
        │   ├── security/         # JwtTokenProvider, JwtAuthFilter
        │   ├── service/          # ProductService, OrderService, UserService, RazorpayService
        │   └── bootstrap/        # DataInitializer.java (seeds 15 items & accounts)
        └── resources/
            ├── application.yml   # Multi-profile config (dev/prod)
            ├── schema.sql        # PostgreSQL schema
            └── data.sql          # Seed data script
```

---

## 🚀 Running the Full Stack Locally

### 1. Run the Frontend (React + Vite)
```powershell
cd "C:\Users\ad14h\.gemini\antigravity\scratch\siad-mess\frontend"
npm install
npm run dev
```
- Open [http://localhost:5173](http://localhost:5173) in your browser.
- *Note:* The frontend features an **automatic graceful fallback** — if the backend is not booted, it seamlessly serves the catalog from client state so the storefront never breaks!

### 2. Run the Backend (Spring Boot)
Ensure Java 17 or higher is installed on your system.
```powershell
cd "C:\Users\ad14h\.gemini\antigravity\scratch\siad-mess\backend"
.\mvnw.cmd spring-boot:run
```
- Server starts on `http://localhost:8080`.
- H2 Database Console (dev mode): `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:siad_mess`, User: `sa`, Password: empty).
- PostgreSQL connection: Set `DATABASE_URL`, `DATABASE_USERNAME`, and `DATABASE_PASSWORD` in environment variables or `application.yml`.

---

## 🔐 Restricted Admin Access & PowerShell CLI

Admin Mode is restricted to whitelisted owners/admins (including `ad14h`).

| Credential | Value | Notes |
|---|---|---|
| **Owner Identity** | `ad14h` | Pre-whitelisted permanent owner (`ad14h@siadmess.com`, `ad14h@campus.edu`, `admin@siadmess.com`) |
| **Admin PIN** | `948210` | Accepted in both Web Gatekeeper and PowerShell CLI |
| **Master Passkey** | `SIAD-ADMIN-2026` | Alternate passkey for Web Gatekeeper and PowerShell CLI |

### Launch via PowerShell
- **Interactive Admin CLI:** Run `.\admin-cli.ps1` (or double-click `ADMIN_CONSOLE.bat`).
- **HTTP Server (`http://localhost:5500`):** Run `.\serve.ps1` or select option `[2]` / `[3]` inside `admin-cli.ps1`.
- **Direct Admin URL:** Open `http://localhost:5500/#/admin` (or `standalone-preview/index.html#/admin`).

---

## 🔑 Demo Accounts & Credentials

| Role | Email | Password | Access |
|---|---|---|---|
| **Admin (Owner)** | `ad14h` / `admin@siadmess.com` | `Admin@123` (PIN `948210`) | Store Admin Panel, Product CRUD, Photo Customizer, Whitelist Manager |
| **Student** | `student@siadmess.com` | `Student@123` | Browsing, Cart, Checkout, Order Tracking, Saved Addresses |

---

## 💳 Razorpay Payment Flow

1. Add items to your cart and proceed to checkout.
2. Fill out your campus delivery details (hostel block, studio room).
3. Click **"Pay with Razorpay"**:
   - In production, it loads the official Razorpay Checkout modal.
   - In development/sandbox mode, it activates the built-in **Razorpay Simulator Modal** allowing one-click test approvals for UPI, Cards, and NetBanking with generated test signatures.
4. An order is created with a unique reference (e.g. `SIAD-261121-8941`) and redirects to the **Order Confirmation** screen.
