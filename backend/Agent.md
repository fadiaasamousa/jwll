# Agent - Backend Context

## Project: Luxe Jewels Backend API

### Technology Stack
- **Framework**: FastAPI (Python 3.10+)
- **Database**: MySQL (XAMPP, localhost:3306)
- **ORM**: SQLAlchemy 2.0
- **Validation**: Pydantic v2
- **Authentication**: JWT (python-jose)
- **Password Hashing**: bcrypt (passlib)
- **AI Integration**: Google Gemini API

### Database Configuration
- Host: localhost
- Port: 3306
- Database: jewelry_db
- User: root
- Password: (none - XAMPP default)

### Environment Variables (.env)
```
DATABASE_URL=mysql+pymysql://root:@localhost:3306/jewelry_db
SECRET_KEY=<your-secret-key>
GEMINI_API_KEY=<your-gemini-api-key>
```

### Project Structure
```
backend/
├── main.py              # FastAPI app entry
├── config.py            # Settings (pydantic-settings)
├── database.py          # SQLAlchemy setup
├── auth.py              # JWT authentication
├── seeder.py            # Database seeder
├── requirements.txt     # Dependencies
├── .env                 # Environment variables
├── models/
│   ├── __init__.py
│   └── models.py        # SQLAlchemy models (12 tables)
├── schemas/
│   ├── __init__.py
│   ├── user.py          # User schemas
│   ├── jeweler.py       # Jeweler schemas
│   ├── product.py       # Product/Category schemas
│   ├── cart.py          # Cart schemas
│   ├── order.py         # Order schemas
│   └── design.py        # AI Design schemas
├── routers/
│   ├── __init__.py
│   ├── auth.py          # /api/auth/*
│   ├── products.py      # /api/products/*
│   ├── cart.py          # /api/cart/*
│   ├── orders.py        # /api/orders/*
│   ├── admin.py         # /api/admin/*
│   └── ai.py            # /api/ai/*
└── static/
    ├── generated_designs/
    └── uploads/
```

### Database Models (12 Tables)
1. **User** - id, username, password, email, first_name, last_name, phone, dob, gender, address, created_at, is_admin
2. **Jeweler** - id, name, shop_name, bio, address, phone, email, rating, created_at
3. **PaymentMethod** - id, method_name, qr_code_image, is_active, notes
4. **Category** - id, name, parent_id (self-referential)
5. **Product** - id, jeweler_id, name, material, karat, weight, price, stock_quantity, description, image_path
6. **ProductImage** - id, product_id, image_path, display_order
7. **product_categories** - M:N junction table
8. **Cart** - id, user_id, updated_at
9. **CartItem** - id, cart_id, product_id, quantity
10. **Order** - id, user_id, payment_method_id, order_date, status, total_amount, shipping_address, transfer_receipt
11. **OrderItem** - id, order_id, product_id, quantity, unit_price, subtotal
12. **UserGeneratedDesign** - id, user_id, selected_options (JSON), generated_image_url, created_at
13. **DesignRequest** - id, user_id, jeweler_id, generated_design_id, request_date, description, attachment_url, estimated_budget, jeweler_price_offer, status

### Enums
- **OrderStatus**: pending, confirmed, processing, shipped, delivered, cancelled
- **DesignRequestStatus**: pending, under_review, quoted, accepted, rejected, completed
- **Gender**: male, female, other

### API Routes Summary

#### Auth (/api/auth)
- POST /register - Register new user
- POST /login - OAuth2PasswordRequestForm login
- GET /me - Get current user
- PUT /me - Update current user

#### Products (/api/products)
- GET / - List products (filters: category_id, material, min_price, max_price)
- GET /{id} - Get product details
- GET /categories/ - List categories
- GET /categories/tree - Category tree

#### Cart (/api/cart)
- GET / - Get user cart
- POST /items - Add item
- PUT /items/{id} - Update quantity
- DELETE /items/{id} - Remove item
- DELETE / - Clear cart

#### Orders (/api/orders)
- GET / - List user orders
- GET /{id} - Get order
- POST / - Create order from cart

#### Admin (/api/admin) - Requires is_admin=True
- Products CRUD
- Categories CRUD
- PaymentMethods CRUD
- Orders management (status updates)
- Design requests management

#### AI (/api/ai)
- POST /generate-design - Generate jewelry design
- GET /my-designs - User's generated designs
- GET /designs/{id} - Get design
- POST /design-requests - Request custom design
- GET /my-design-requests - User's design requests

### Development Commands
```bash
# Install dependencies
pip install -r requirements.txt

# Run database seeder
python seeder.py

# Start development server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Test Credentials (from seeder)
- Admin: admin / admin123
- User: john_doe / password123

### CORS Configuration
- allow_origins: ["*"]
- allow_credentials: True
- allow_methods: ["*"]
- allow_headers: ["*"]

### Notes
- All protected routes use Bearer token authentication
- Admin routes require is_admin=True in user model
- AI design generation uses Google Gemini API (gemini-2.0-flash-exp model)
- Generated designs saved to static/generated_designs/
- Static files served at /static/