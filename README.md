# 🍊 Citrus & Bean — Fresh Juice & Cafe Shop

A modern, responsive, and easy-to-use web application for a **Fresh Juice & Cafe shop**, built with a **React.js** frontend, **Java Spring Boot 3** backend, and **MySQL** database.

---

## 🌟 Key Features

### 🛒 Customer Features
- **Modern Homepage**:
  - Shop branding & hero section with catchy slogan & value badges
  - Quick category selector
  - Popular juices section with instant customization & order triggers
  - Best sellers showcase
  - About Us story (100% cold-pressed, farm-fresh fruit)
  - Location, opening hours & contact hotline
- **Juice & Cafe Menu**:
  - Live category filtering across:
    - 🍊 **Fresh Juices**
    - 🥤 **Milkshakes**
    - 🫐 **Smoothies**
    - 🥗 **Fruit Bowls**
    - 🍹 **Mocktails**
    - ☕ **Coffee**
    - 🥪 **Snacks**
  - Instant live search by name, ingredients, or category
  - Filter by *Popular* or *Best Sellers*
- **Product Customization Modal**:
  - **Size**: Small (250ml) / Medium (350ml) / Large (500ml)
  - **Sugar**: No Sugar / Less / Normal
  - **Ice**: No Ice / Less / Normal
  - Real-time subtotal pricing calculation
- **Shopping Cart & Checkout**:
  - Interactive slide-over cart drawer
  - Persistent cart saved in browser storage
  - Choose between **Doorstep Delivery** or **Store Pickup**
  - Enter Customer Name, Mobile Number, and Delivery Address
  - Cash on Delivery / Pay on Pickup
- **Order Confirmation & Tracking**:
  - Immediate friendly Order ID (e.g. `FJ-5301-538`)
  - Live order tracking pipeline:
    `Order Placed` ➔ `Confirmed` ➔ `Preparing Fresh` ➔ `Ready for Dispatch` ➔ `Out for Delivery` ➔ `Delivered`
  - Lookup previous orders by mobile number or order tracking ID

---

### 🛡️ Admin Dashboard (Shop Owner)
- **Login**: Pre-configured secure credentials:
  - **Email**: `admin@freshjuice.com`
  - **Password**: `admin123`
- **Product Management**:
  - Add new products (with category, pricing, description, and image URL or image file upload)
  - Edit existing products
  - Delete products
  - Quick inline price updater
  - Toggle Available / Sold Out switch
- **Category Management**:
  - View all categories & create new categories
- **Customer Orders Management**:
  - View all incoming customer orders with complete customer details, delivery address, items, and selected customizations (Size, Sugar, Ice)
  - Change order status in real time:
    - `NEW`
    - `CONFIRMED`
    - `PREPARING`
    - `READY`
    - `OUT_FOR_DELIVERY`
    - `DELIVERED`
    - `CANCELLED`
  - Filter orders by status

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite, Lucide Icons, Modern CSS Design System |
| **Backend** | Java 17, Spring Boot 3.3.4, Spring Data JPA, Hibernate, Validation |
| **Database** | MySQL 8.0+ (with MySQL Dialect + auto-initialized DDL scripts) |
| **Architecture** | RESTful APIs, Clean Multi-Tiered Architecture (Controller-Service-Repository-Entity) |

---

## 🗄️ Database Schema

The database uses standard relational models with primary keys, foreign keys, and indexes:

1. **`users`**:
   - `id` (PK, Auto Increment), `name`, `email` (Unique), `phone`, `password`, `role` (`ROLE_CUSTOMER` / `ROLE_ADMIN`), `created_at`
2. **`categories`**:
   - `id` (PK, Auto Increment), `name` (Unique), `description`, `image_url`, `display_order`, `is_active`, `created_at`
3. **`products`**:
   - `id` (PK, Auto Increment), `category_id` (FK ➔ `categories.id`), `name`, `description`, `price`, `image_url`, `is_available`, `is_customizable`, `is_popular`, `is_best_seller`, `created_at`
4. **`addresses`**:
   - `id` (PK, Auto Increment), `user_id` (FK ➔ `users.id`, nullable), `customer_name`, `phone`, `street_address`, `city`, `postal_code`, `notes`, `created_at`
5. **`orders`**:
   - `id` (PK, Auto Increment), `order_number` (Unique, e.g. `FJ-1001-20`), `user_id` (FK ➔ `users.id`, nullable), `customer_name`, `customer_phone`, `order_type` (`DELIVERY` / `STORE_PICKUP`), `address_id` (FK ➔ `addresses.id`, nullable), `delivery_address_text`, `total_amount`, `delivery_fee`, `status` (`NEW`, `CONFIRMED`, `PREPARING`, `READY`, `OUT_FOR_DELIVERY`, `DELIVERED`, `CANCELLED`), `payment_method`, `special_instructions`, `created_at`, `updated_at`
6. **`order_items`**:
   - `id` (PK, Auto Increment), `order_id` (FK ➔ `orders.id`), `product_id` (FK ➔ `products.id`), `product_name`, `price`, `quantity`, `size`, `sugar`, `ice`, `subtotal`
7. **`cart_items`**:
   - `id` (PK, Auto Increment), `session_id`, `user_id` (FK ➔ `users.id`, nullable), `product_id` (FK ➔ `products.id`), `quantity`, `size`, `sugar`, `ice`, `created_at`

DDL script is located at: `backend/src/main/resources/schema.sql`  
Seed data is located at: `backend/src/main/resources/data.sql`

---

## 🚀 Running the Project

### 1. Backend (Spring Boot)

#### Prerequisites:
- Java 17+ installed.
- (Optional) MySQL Server 8.0+. If your local MySQL is started, configure credentials in `backend/src/main/resources/application.properties` or run with profile `mysql`. By default, it runs with zero setup out-of-the-box in MySQL compatibility mode!

#### Steps:
```bash
cd backend
# Run backend on port 8080
./mvnw spring-boot:run
```

To run with your local MySQL database:
```bash
./mvnw spring-boot:run -Dspring-boot.run.profiles=mysql
```

---

### 2. Frontend (React + Vite)

#### Prerequisites:
- Node.js 18+ and npm installed.

#### Steps:
```bash
cd frontend
npm install
npm run dev
```

Visit the website at: **`http://localhost:5173/`**

---

## 📡 Key REST APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/categories` | Retrieve all active categories |
| `POST` | `/api/categories` | Create a new category (Admin) |
| `GET` | `/api/products` | Retrieve all available products |
| `GET` | `/api/products/popular` | Retrieve popular juices and drinks |
| `GET` | `/api/products/bestsellers` | Retrieve weekly best sellers |
| `GET` | `/api/products/search?q={query}` | Search products by name/description |
| `POST` | `/api/products` | Create a new product (Admin) |
| `PUT` | `/api/products/{id}` | Update product details (Admin) |
| `PATCH` | `/api/products/{id}/toggle-availability` | Toggle Available / Sold Out status |
| `PATCH` | `/api/products/{id}/price` | Update product price |
| `DELETE` | `/api/products/{id}` | Delete a product |
| `POST` | `/api/upload` | Upload product image file |
| `POST` | `/api/orders` | Place a customer order |
| `GET` | `/api/orders` | List all orders (Admin) |
| `GET` | `/api/orders/number/{orderNumber}` | Look up order by Order Number |
| `GET` | `/api/orders/phone/{phone}` | Look up orders by Customer Mobile |
| `PATCH` | `/api/orders/{id}/status` | Update order status (Admin) |
| `POST` | `/api/auth/login` | User & Admin authentication |
