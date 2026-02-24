# تقرير المستخدم - موقع مجوهرات لاكس جويلز

## ملخص المشروع

تم إنشاء موقع مجوهرات فاخرة احترافي مع نظام Backend كامل.

---

## الفرونت إند (Next.js)

### التقنيات المستخدمة
- Framework: Next.js 15+ (App Router)
- Styling: Tailwind CSS
- Language: TypeScript

### الصفحات المنشأة

#### 1. الصفحة الرئيسية
- Hero Section مع صورة خلفية فاخرة
- أزرار Call To Action (Shop Now / Design Your Own)
- قسم Best Sellers (أفضل المنتجات)
- قسم Collections (المجموعات)
- قسم آراء العملاء

#### 2. صفحة المتجر
- شبكة عرض منتجات
- فلاتر متقدمة (النوع، المعدن، الحجر، السعر)

#### 3. صفحة تفاصيل المنتج
- معرض صور متعددة
- اختيار المقاس والكمية
- زر إضافة للسلة

#### 4. صفحة التصميم المخصص
- واجهة متعددة الخطوات
- معاينة التصميم

---

## الباك إند (FastAPI)

### التقنيات المستخدمة
- Framework: FastAPI (Python)
- Database: MySQL (XAMPP)
- ORM: SQLAlchemy + Pydantic
- Authentication: JWT
- AI Integration: Google Gemini API

### هيكل المشروع
```
backend/
├── main.py              # نقطة الدخول الرئيسية
├── config.py            # إعدادات التطبيق
├── database.py          # اتصال قاعدة البيانات
├── auth.py              # نظام المصادقة JWT
├── seeder.py            # بيانات تجريبية
├── requirements.txt     # المكتبات المطلوبة
├── models/              # نماذج قاعدة البيانات
├── schemas/             # مخططات Pydantic
├── routers/             # مسارات API
└── static/              # الملفات الثابتة
```

### جداول قاعدة البيانات (12 جدول)
1. users - حسابات المستخدمين
2. jewelers - تجار المجوهرات
3. payment_methods - طرق الدفع
4. categories - تصنيفات المنتجات
5. products - المنتجات
6. product_images - صور المنتجات
7. product_categories - ربط المنتجات بالتصنيفات
8. carts - سلات التسوق
9. cart_items - عناصر السلة
10. orders - الطلبات
11. order_items - عناصر الطلبات
12. user_generated_designs - التصاميم المولدة بالذكاء الاصطناعي
13. design_requests - طلبات التصميم المخصص

### مسارات API

#### المصادقة `/api/auth/`
| الطريقة | المسار | الوصف |
|---------|--------|-------|
| POST | /register | تسجيل مستخدم جديد |
| POST | /login | تسجيل الدخول |
| GET | /me | معلومات المستخدم |
| PUT | /me | تحديث المعلومات |

#### المنتجات `/api/products/`
| الطريقة | المسار | الوصف |
|---------|--------|-------|
| GET | / | قائمة المنتجات مع الفلاتر |
| GET | /{id} | تفاصيل منتج |
| GET | /categories/ | قائمة التصنيفات |

#### سلة التسوق `/api/cart/`
| الطريقة | المسار | الوصف |
|---------|--------|-------|
| GET | / | عرض السلة |
| POST | /items | إضافة للسلة |
| PUT | /items/{id} | تحديث كمية |
| DELETE | /items/{id} | حذف من السلة |

#### الطلبات `/api/orders/`
| الطريقة | المسار | الوصف |
|---------|--------|-------|
| GET | / | قائمة الطلبات |
| GET | /{id} | تفاصيل طلب |
| POST | / | إنشاء طلب جديد |

#### الذكاء الاصطناعي `/api/ai/`
| الطريقة | المسار | الوصف |
|---------|--------|-------|
| POST | /generate-design | توليد تصميم مجوهرات |
| GET | /my-designs | تصاميم المستخدم |
| POST | /design-requests | طلب تصميم مخصص |

#### لوحة التحكم `/api/admin/`
- CRUD للمنتجات والتصنيفات وطرق الدفع
- إدارة الطلبات وطلبات التصميم

---

## ميزة تصميم المجوهرات بالذكاء الاصطناعي

### Endpoint: `POST /api/ai/generate-design`

#### المدخلات:
```json
{
    "type": "Ring",
    "color": "Yellow",
    "shape": "Round",
    "material": "Gold",
    "karat": "18k",
    "gemstone_type": "Diamond",
    "gemstone_color": "White"
}
```

#### الناتج:
- صورة تصميم مولدة بالذكاء الاصطناعي
- رابط الصورة المحفوظة

---

## تعليمات التشغيل

### 1. إعداد قاعدة البيانات
- تشغيل XAMPP
- إنشاء قاعدة بيانات `jewelry_db`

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

---

## بيانات الاختبار

### حساب المدير:
- Username: `admin`
- Password: `admin123`

### حساب مستخدم:
- Username: `john_doe`
- Password: `password123`

---

## الخطوات التالية

1. ربط الفرونت إند مع الباك إند
2. إضافة نظام الدفع الفعلي
3. تحسين أمان API
4. إضافة اختبارات الوحدة
5. نشر المشروع على خادم إنتاج

---

## حالة التشغيل

### تم بنجاح:
- تثبيت Python 3.12.10
- تثبيت جميع المكتبات المطلوبة
- إنشاء قاعدة البيانات `jewelry_db`
- تشغيل Seeder (3 تجار، 5 مستخدمين، 10 تصنيفات، 10 منتجات)
- تشغيل الخادم على http://localhost:8000

### اختبارات API:
- `/` - يعمل ✓
- `/api/products/` - يعيد 10 منتجات ✓
- `/api/products/categories/` - يعيد 10 تصنيفات ✓
- `/api/auth/login` - يعيد JWT Token ✓
- `/api/auth/me` - يعيد بيانات المستخدم ✓

### روابط مهمة:
- API: http://localhost:8000
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
