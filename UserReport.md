# User Report - Luxe Jewels Website

## Project Summary
تم إنشاء موقع مجوهرات فاخرة احترافي باستخدام Next.js و Tailwind CSS.

## Pages Created

### 1. Home Page (الصفحة الرئيسية)
- Hero Section مع صورة خلفية فاخرة
- عنوان جذاب: "Discover Unparalleled Elegance"
- أزرار Call To Action (Shop Now / Design Your Own)
- قسم Best Sellers (أفضل المنتجات)
- قسم Collections (المجموعات: خواتم، أساور، قلادات، أقراط)
- قسم آراء العملاء مع carousel
- Footer أنيق مع روابط التواصل والسوشيال ميديا

### 2. Shop Page (صفحة عرض المنتجات)
- شبكة عرض منتجات (Grid Layout)
- كل منتج يحتوي: صورة، اسم، سعر، زر عرض
- فلاتر متقدمة:
  - حسب النوع (Rings, Necklaces, Bracelets, Earrings)
  - حسب المعدن (Gold, White Gold, Silver, Platinum)
  - حسب الحجر الكريم (Diamond, Ruby, Sapphire, Emerald, Pearl)
  - حسب السعر (Under $1000, $1000-2500, $2500-5000, Over $5000)
- خيار الترتيب (Featured, Price, Name)

### 3. Product Details Page (صفحة تفاصيل المنتج)
- Image Gallery مع عرض صور متعددة
- وصف احترافي جذاب
- اختيار المقاس
- اختيار الكمية
- زر إضافة إلى السلة
- قسم منتجات مشابهة
- تفاصيل المنتج (المعدن، الحجر، الوزن، إلخ)

### 4. Custom Design Page (صفحة تصميم مجوهرات مخصصة)
- واجهة تفاعلية متعددة الخطوات:
  1. اختيار نوع القطعة (Ring, Necklace, Bracelet, Earrings)
  2. اختيار المعدن (Yellow Gold, White Gold, Rose Gold, Platinum, Silver)
  3. اختيار الحجر الكريم (Diamond, Ruby, Sapphire, Emerald, Amethyst, Pearl)
  4. إدخال بيانات العميل والتفاصيل
- معاينة تقريبية للتصميم
- نموذج طلب تصميم خاص

## Design Features
- تصميم عصري Minimal & Luxury
- ألوان: أسود، ذهبي، أبيض عاجي
- خطوط أنيقة: Playfair Display + Inter
- متجاوب بالكامل (Responsive Design)
- صور مجوهرات حقيقية عالية الجودة من Unsplash
- ظلال ناعمة (Soft Shadows)
- تأثيرات Hover أنيقة
- أنيميشن خفيف عند التمرير

## Technical Details
- Framework: Next.js 15+ (App Router)
- Styling: Tailwind CSS
- Language: TypeScript
- Custom animations in CSS

## Next Steps (Frontend)
- إضافة نظام سلة التسوق
- إضافة صفحة Checkout
- ربط مع Backend API
- إضافة نظام مصادقة المستخدم
- تحسين SEO

---

# Backend API - Luxe Jewels

## تقرير إنشاء الباك إند

### تاريخ الإنشاء: 2026-02-24

### المجلد: `backend/`

## التقنيات المستخدمة
- **Framework**: FastAPI (Python)
- **Database**: MySQL (XAMPP)
- **ORM**: SQLAlchemy + Pydantic
- **Authentication**: JWT (JSON Web Tokens)
- **AI Integration**: Google Gemini API

## هيكل المشروع
```
backend/
├── main.py              # نقطة الدخول الرئيسية
├── config.py            # إعدادات التطبيق
├── database.py          # اتصال قاعدة البيانات
├── auth.py              # نظام المصادقة JWT
├── seeder.py            # ملء قاعدة البيانات بالبيانات التجريبية
├── requirements.txt     # المكتبات المطلوبة
├── .env.example         # نموذج متغيرات البيئة
├── models/              # نماذج قاعدة البيانات
│   └── models.py        # 12 جدول
├── schemas/             # مخططات Pydantic
├── routers/             # مسارات API
│   ├── auth.py          # المصادقة
│   ├── products.py      # المنتجات
│   ├── cart.py          # سلة التسوق
│   ├── orders.py        # الطلبات
│   ├── admin.py         # لوحة التحكم
│   └── ai.py            # تصميم المجوهرات بالذكاء الاصطناعي
└── static/              # الملفات الثابتة
```

## جداول قاعدة البيانات (12 جدول)
1. **users** - حسابات المستخدمين
2. **jewelers** - تجار المجوهرات
3. **payment_methods** - طرق الدفع
4. **categories** - تصنيفات المنتجات
5. **products** - المنتجات
6. **product_images** - صور المنتجات
7. **product_categories** - ربط المنتجات بالتصنيفات
8. **carts** - سلات التسوق
9. **cart_items** - عناصر السلة
10. **orders** - الطلبات
11. **order_items** - عناصر الطلبات
12. **user_generated_designs** - التصاميم المولدة بالذكاء الاصطناعي
13. **design_requests** - طلبات التصميم المخصص

## API Endpoints

### المصادقة (`/api/auth/`)
- `POST /register` - تسجيل مستخدم جديد
- `POST /login` - تسجيل الدخول والحصول على JWT Token
- `GET /me` - معلومات المستخدم الحالي
- `PUT /me` - تحديث معلومات المستخدم

### المنتجات (`/api/products/`)
- `GET /` - قائمة المنتجات مع الفلاتر
- `GET /{id}` - تفاصيل منتج
- `GET /categories/` - قائمة التصنيفات

### سلة التسوق (`/api/cart/`)
- `GET /` - عرض السلة
- `POST /items` - إضافة للسلة
- `PUT /items/{id}` - تحديث كمية
- `DELETE /items/{id}` - حذف من السلة

### الطلبات (`/api/orders/`)
- `GET /` - قائمة طلبات المستخدم
- `GET /{id}` - تفاصيل طلب
- `POST /` - إنشاء طلب جديد

### الذكاء الاصطناعي (`/api/ai/`)
- `POST /generate-design` - توليد تصميم مجوهرات بالذكاء الاصطناعي
- `GET /my-designs` - تصاميم المستخدم
- `POST /design-requests` - طلب تصميم مخصص

### لوحة التحكم (`/api/admin/`) - يتطلب صلاحيات Admin
- CRUD للمنتجات والتصنيفات وطرق الدفع
- إدارة الطلبات
- إدارة طلبات التصميم المخصص

## ميزة تصميم المجوهرات بالذكاء الاصطناعي
- Endpoint: `POST /api/ai/generate-design`
- المدخلات: type, color, shape, material, karat, gemstone_type, gemstone_color
- الناتج: صورة تصميم مولدة + رابط الصورة

## تشغيل المشروع

### 1. إنشاء قاعدة البيانات
```sql
CREATE DATABASE jewelry_db;
```

### 2. تثبيت المكتبات
```bash
cd backend
pip install -r requirements.txt
```

### 3. تشغيل Seeder
```bash
python seeder.py
```

### 4. تشغيل الخادم
```bash
uvicorn main:app --reload
```

### 5. الوصول للتوثيق
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## بيانات الاختبار
**Admin:**
- Username: admin
- Password: admin123

**User:**
- Username: john_doe
- Password: password123

## الخطوات التالية
- ربط الفرونت إند مع الباك إند
- إضافة نظام الدفع الفعلي
- تحسين أمان API
- إضافة اختبارات الوحدة