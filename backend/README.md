# Luxe Jewels Backend API

A complete FastAPI backend for a Jewelry E-commerce and AI Design Platform with MySQL database integration.

## Table of Contents

- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Frontend Integration Guide](#frontend-integration-guide)
- [API Endpoints](#api-endpoints)

## Technology Stack

- **Framework**: FastAPI (Python 3.10+)
- **Database**: MySQL (XAMPP)
- **ORM**: SQLAlchemy with Pydantic
- **Authentication**: JWT (JSON Web Tokens)
- **AI Integration**: Google Gemini API
- **API Documentation**: Swagger UI / ReDoc

## Project Structure

```
backend/
├── main.py              # FastAPI application entry point
├── config.py            # Configuration settings
├── database.py          # Database connection and session management
├── auth.py              # Authentication utilities (JWT, password hashing)
├── seeder.py            # Database seeder for sample data
├── requirements.txt     # Python dependencies
├── .env.example         # Environment variables template
├── models/
│   ├── __init__.py
│   └── models.py        # SQLAlchemy database models
├── schemas/
│   ├── __init__.py
│   ├── user.py          # User Pydantic schemas
│   ├── jeweler.py       # Jeweler Pydantic schemas
│   ├── product.py       # Product/Category Pydantic schemas
│   ├── cart.py          # Cart Pydantic schemas
│   ├── order.py         # Order Pydantic schemas
│   └── design.py        # AI Design Pydantic schemas
├── routers/
│   ├── __init__.py
│   ├── auth.py          # Authentication endpoints
│   ├── products.py      # Product browsing endpoints
│   ├── cart.py          # Shopping cart endpoints
│   ├── orders.py        # Order management endpoints
│   ├── admin.py         # Admin dashboard endpoints
│   └── ai.py            # AI design generation endpoints
└── static/
    ├── generated_designs/   # AI-generated jewelry designs
    └── uploads/             # Product images and uploads
```

## Setup Instructions

### 1. Install XAMPP and Setup MySQL

1. Download and install XAMPP from [https://www.apachefriends.org/](https://www.apachefriends.org/)
2. Open XAMPP Control Panel
3. Start the Apache and MySQL modules
4. Click "Admin" next to MySQL to open phpMyAdmin
5. Create a new database named `jewelry_db`:
   - Go to "Databases" tab
   - Enter "jewelry_db" in the database name field
   - Click "Create"

### 2. Setup Python Virtual Environment

```bash
# Navigate to the backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
DATABASE_URL=mysql+pymysql://root:@localhost:3306/jewelry_db
SECRET_KEY=your-super-secret-key-change-this-in-production
GEMINI_API_KEY=your-gemini-api-key-here
```

**To get a Gemini API Key:**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in your `.env` file

### 5. Run the Database Seeder

```bash
python seeder.py
```

This will:
- Create all database tables
- Populate the database with sample data (jewelers, users, categories, products, payment methods)

### 6. Start the FastAPI Server

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### 7. Access API Documentation

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Documentation

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/auth/me` | Get current user info |
| PUT | `/api/auth/me` | Update current user info |

### Product Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products/` | Get all products (with filters) |
| GET | `/api/products/{id}` | Get single product details |
| GET | `/api/products/categories/` | Get all categories |
| GET | `/api/products/categories/tree` | Get category tree |

### Cart Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cart/` | Get user's cart |
| POST | `/api/cart/items` | Add item to cart |
| PUT | `/api/cart/items/{id}` | Update cart item quantity |
| DELETE | `/api/cart/items/{id}` | Remove item from cart |
| DELETE | `/api/cart/` | Clear cart |

### Order Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders/` | Get user's orders |
| GET | `/api/orders/{id}` | Get order details |
| POST | `/api/orders/` | Create order from cart |

### AI Design Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/generate-design` | Generate AI jewelry design |
| GET | `/api/ai/my-designs` | Get user's generated designs |
| GET | `/api/ai/designs/{id}` | Get specific design |
| POST | `/api/ai/design-requests` | Request custom design from jeweler |
| GET | `/api/ai/my-design-requests` | Get user's design requests |

### Admin Endpoints (Requires Admin Access)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/products` | Create product |
| PUT | `/api/admin/products/{id}` | Update product |
| DELETE | `/api/admin/products/{id}` | Delete product |
| POST | `/api/admin/categories` | Create category |
| DELETE | `/api/admin/categories/{id}` | Delete category |
| POST | `/api/admin/payment-methods` | Create payment method |
| PUT | `/api/admin/payment-methods/{id}` | Update payment method |
| DELETE | `/api/admin/payment-methods/{id}` | Delete payment method |
| GET | `/api/admin/orders` | Get all orders |
| PUT | `/api/admin/orders/{id}` | Update order status |
| GET | `/api/admin/design-requests` | Get all design requests |
| PUT | `/api/admin/design-requests/{id}` | Update design request |

## Frontend Integration Guide

### Authentication

#### 1. User Registration

```javascript
async function register(userData) {
    const response = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            username: 'johndoe',
            email: 'john@example.com',
            password: 'securepassword123',
            first_name: 'John',
            last_name: 'Doe'
        })
    });
    
    const data = await response.json();
    return data;
}
```

#### 2. User Login

```javascript
async function login(username, password) {
    const formData = new FormData();
    formData.append('username', username);
    formData.append('password', password);
    
    const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        body: formData
    });
    
    const data = await response.json();
    
    // Store the token
    localStorage.setItem('access_token', data.access_token);
    return data;
}
```

#### 3. Authenticated Requests

```javascript
async function getAuthenticatedUser() {
    const token = localStorage.getItem('access_token');
    
    const response = await fetch('http://localhost:8000/api/auth/me', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    
    const data = await response.json();
    return data;
}
```

### Product Browsing

```javascript
// Get all products
async function getProducts(filters = {}) {
    const params = new URLSearchParams();
    
    if (filters.category_id) params.append('category_id', filters.category_id);
    if (filters.material) params.append('material', filters.material);
    if (filters.min_price) params.append('min_price', filters.min_price);
    if (filters.max_price) params.append('max_price', filters.max_price);
    
    const response = await fetch(`http://localhost:8000/api/products/?${params}`);
    return await response.json();
}

// Get single product
async function getProduct(productId) {
    const response = await fetch(`http://localhost:8000/api/products/${productId}`);
    return await response.json();
}
```

### Cart Management

```javascript
// Add to cart
async function addToCart(productId, quantity = 1) {
    const token = localStorage.getItem('access_token');
    
    const response = await fetch('http://localhost:8000/api/cart/items', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            product_id: productId,
            quantity: quantity
        })
    });
    
    return await response.json();
}

// Get cart
async function getCart() {
    const token = localStorage.getItem('access_token');
    
    const response = await fetch('http://localhost:8000/api/cart/', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    
    return await response.json();
}

// Remove from cart
async function removeFromCart(itemId) {
    const token = localStorage.getItem('access_token');
    
    await fetch(`http://localhost:8000/api/cart/items/${itemId}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
}
```

### AI Design Generation

```javascript
async function generateAIDesign(designOptions) {
    const token = localStorage.getItem('access_token');
    
    const response = await fetch('http://localhost:8000/api/ai/generate-design', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            type: 'Ring',           // Ring, Necklace, Bracelet, Earrings
            color: 'Yellow',        // Yellow, White, Rose, etc.
            shape: 'Round',         // Round, Oval, Square, etc.
            material: 'Gold',       // Gold, Silver, Platinum
            karat: '18k',          // 18k, 21k, 24k, etc.
            gemstone_type: 'Diamond', // Diamond, Ruby, Sapphire, Emerald, None
            gemstone_color: 'White'   // White, Red, Blue, Green, etc.
        })
    });
    
    const data = await response.json();
    return data;
}

// Example usage
const design = await generateAIDesign({
    type: 'Ring',
    color: 'Rose',
    shape: 'Cushion',
    material: 'Gold',
    karat: '18k',
    gemstone_type: 'Sapphire',
    gemstone_color: 'Blue'
});

console.log('Generated Image URL:', design.generated_image_url);
console.log('Design ID:', design.id);
```

### Creating an Order

```javascript
async function createOrder(orderData) {
    const token = localStorage.getItem('access_token');
    
    const response = await fetch('http://localhost:8000/api/orders/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            payment_method_id: 1,
            shipping_address: '123 Main Street, City, Country'
        })
    });
    
    return await response.json();
}
```

## Test Credentials

After running the seeder, you can use these credentials:

**Admin Account:**
- Username: `admin`
- Password: `admin123`

**User Account:**
- Username: `john_doe`
- Password: `password123`

## Database Schema

The database includes the following tables:

1. **users** - Customer accounts
2. **jewelers** - Jewelry shop owners/administrators
3. **payment_methods** - Available payment options
4. **categories** - Product categories (with subcategories)
5. **products** - Jewelry items
6. **product_images** - Additional product images
7. **product_categories** - Many-to-many product-category relationship
8. **carts** - Shopping carts
9. **cart_items** - Items in shopping carts
10. **orders** - Customer orders
11. **order_items** - Items in orders
12. **user_generated_designs** - AI-generated designs
13. **design_requests** - Custom design requests to jewelers

## License

This project is for educational purposes.
