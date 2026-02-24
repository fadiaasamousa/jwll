import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from datetime import datetime
from sqlalchemy import text
from database import SessionLocal, create_tables
from models.models import (
    User, Jeweler, PaymentMethod, Category, Product, ProductImage,
    Cart, CartItem, Order, OrderItem, UserGeneratedDesign, DesignRequest,
    OrderStatus, DesignRequestStatus, Gender
)
from auth import get_password_hash


def clear_database(db):
    print("Clearing existing data...")
    
    db.query(DesignRequest).delete()
    db.query(UserGeneratedDesign).delete()
    db.query(OrderItem).delete()
    db.query(Order).delete()
    db.query(CartItem).delete()
    db.query(Cart).delete()
    db.query(ProductImage).delete()
    db.execute(text("DELETE FROM product_categories"))
    db.query(Product).delete()
    db.query(Category).delete()
    db.query(PaymentMethod).delete()
    db.query(Jeweler).delete()
    db.query(User).delete()
    db.commit()
    print("Database cleared.")


def seed_jewelers(db):
    print("Seeding jewelers...")
    jewelers = [
        Jeweler(
            name="Ahmed Al-Rashid",
            shop_name="Golden Dreams Jewelry",
            bio="Master jeweler with 25 years of experience in crafting exquisite gold and diamond pieces. Specializing in traditional Arabian designs with modern touches.",
            address="123 Gold Souk Street, Dubai, UAE",
            phone="+971-50-123-4567",
            email="ahmed@goldendreams.com",
            rating=4.9
        ),
        Jeweler(
            name="Sarah Mitchell",
            shop_name="Elegance & Co.",
            bio="Contemporary jewelry designer known for minimalist platinum and silver creations. Featured in Vogue and Harper's Bazaar.",
            address="456 Fifth Avenue, New York, NY 10001",
            phone="+1-212-555-0101",
            email="sarah@eleganceco.com",
            rating=4.8
        ),
        Jeweler(
            name="Takeshi Yamamoto",
            shop_name="Yamamoto Precious Crafts",
            bio="Third-generation Japanese jeweler specializing in delicate pearl and gold work. Known for exceptional craftsmanship and attention to detail.",
            address="789 Ginza Boulevard, Tokyo, Japan",
            phone="+81-3-1234-5678",
            email="takeshi@yamamotocrafts.jp",
            rating=4.7
        )
    ]
    
    for jeweler in jewelers:
        db.add(jeweler)
    db.commit()
    print(f"Added {len(jewelers)} jewelers.")
    return jewelers


def seed_users(db):
    print("Seeding users...")
    users = [
        User(
            username="admin",
            email="admin@luxejewels.com",
            password=get_password_hash("admin123"),
            first_name="Admin",
            last_name="User",
            phone="+1-555-000-0001",
            is_admin=True,
            address="Admin Office, Luxe Jewels HQ"
        ),
        User(
            username="john_doe",
            email="john.doe@email.com",
            password=get_password_hash("password123"),
            first_name="John",
            last_name="Doe",
            phone="+1-555-123-4567",
            dob=datetime(1990, 5, 15),
            gender=Gender.male,
            address="123 Main Street, Los Angeles, CA 90001"
        ),
        User(
            username="jane_smith",
            email="jane.smith@email.com",
            password=get_password_hash("password123"),
            first_name="Jane",
            last_name="Smith",
            phone="+1-555-987-6543",
            dob=datetime(1985, 8, 22),
            gender=Gender.female,
            address="456 Oak Avenue, Chicago, IL 60601"
        ),
        User(
            username="mohammed_ali",
            email="mohammed.ali@email.com",
            password=get_password_hash("password123"),
            first_name="Mohammed",
            last_name="Ali",
            phone="+971-50-555-1234",
            dob=datetime(1988, 12, 1),
            gender=Gender.male,
            address="Al Wasl Road, Dubai, UAE"
        ),
        User(
            username="emily_chen",
            email="emily.chen@email.com",
            password=get_password_hash("password123"),
            first_name="Emily",
            last_name="Chen",
            phone="+1-555-789-0123",
            dob=datetime(1992, 3, 28),
            gender=Gender.female,
            address="789 Pine Street, San Francisco, CA 94102"
        )
    ]
    
    for user in users:
        db.add(user)
    db.commit()
    print(f"Added {len(users)} users.")
    return users


def seed_categories(db):
    print("Seeding categories...")
    
    categories = {
        "Rings": Category(name="Rings"),
        "Necklaces": Category(name="Necklaces"),
        "Bracelets": Category(name="Bracelets"),
        "Earrings": Category(name="Earrings")
    }
    
    for cat in categories.values():
        db.add(cat)
    db.commit()
    
    subcategories = [
        Category(name="Engagement Rings", parent_id=categories["Rings"].id),
        Category(name="Wedding Bands", parent_id=categories["Rings"].id),
        Category(name="Statement Necklaces", parent_id=categories["Necklaces"].id),
        Category(name="Pendants", parent_id=categories["Necklaces"].id),
        Category(name="Tennis Bracelets", parent_id=categories["Bracelets"].id),
        Category(name="Charm Bracelets", parent_id=categories["Bracelets"].id)
    ]
    
    for subcat in subcategories:
        db.add(subcat)
    db.commit()
    
    all_categories = list(categories.values()) + subcategories
    print(f"Added {len(all_categories)} categories.")
    return all_categories


def seed_payment_methods(db):
    print("Seeding payment methods...")
    methods = [
        PaymentMethod(
            method_name="Bank Transfer",
            qr_code_image="/static/uploads/bank_transfer_qr.png",
            is_active=True,
            notes="Please transfer the exact amount and upload the receipt. Orders will be processed after payment verification."
        ),
        PaymentMethod(
            method_name="Cash on Delivery",
            qr_code_image=None,
            is_active=True,
            notes="Pay when you receive your order. Additional 5% COD fee applies."
        )
    ]
    
    for method in methods:
        db.add(method)
    db.commit()
    print(f"Added {len(methods)} payment methods.")
    return methods


def seed_products(db, jewelers, categories):
    print("Seeding products...")
    
    products_data = [
        {
            "name": "Celestial Diamond Engagement Ring",
            "material": "Gold",
            "karat": "18k",
            "weight": 4.5,
            "price": 4500.00,
            "stock_quantity": 5,
            "description": "A stunning 18k gold engagement ring featuring a brilliant 1.5-carat diamond surrounded by smaller accent diamonds. The elegant twisted band design symbolizes eternal love.",
            "image_path": "/static/uploads/ring1.jpg",
            "jeweler_id": jewelers[0].id,
            "category_names": ["Rings", "Engagement Rings"]
        },
        {
            "name": "Pearl Cascade Necklace",
            "material": "Gold",
            "karat": "24k",
            "weight": 25.0,
            "price": 8900.00,
            "stock_quantity": 3,
            "description": "An exquisite 24k gold necklace adorned with graduated South Sea pearls. Each pearl is hand-selected for its lustrous finish and perfect shape.",
            "image_path": "/static/uploads/necklace1.jpg",
            "jeweler_id": jewelers[2].id,
            "category_names": ["Necklaces", "Statement Necklaces"]
        },
        {
            "name": "Modern Platinum Tennis Bracelet",
            "material": "Platinum",
            "karat": None,
            "weight": 15.0,
            "price": 12500.00,
            "stock_quantity": 2,
            "description": "A sleek platinum tennis bracelet featuring 20 round brilliant-cut diamonds totaling 5 carats. Perfect for the modern woman who appreciates understated luxury.",
            "image_path": "/static/uploads/bracelet1.jpg",
            "jeweler_id": jewelers[1].id,
            "category_names": ["Bracelets", "Tennis Bracelets"]
        },
        {
            "name": "Ruby Drop Earrings",
            "material": "Gold",
            "karat": "18k",
            "weight": 3.2,
            "price": 3200.00,
            "stock_quantity": 7,
            "description": "Elegant 18k yellow gold drop earrings featuring oval-cut Burmese rubies surrounded by diamond halos. Perfect for special occasions.",
            "image_path": "/static/uploads/earrings1.jpg",
            "jeweler_id": jewelers[0].id,
            "category_names": ["Earrings"]
        },
        {
            "name": "His & Hers Wedding Band Set",
            "material": "Gold",
            "karat": "14k",
            "weight": 12.0,
            "price": 2800.00,
            "stock_quantity": 10,
            "description": "A matching set of 14k gold wedding bands with subtle hammered texture. The set includes one 6mm band and one 4mm band.",
            "image_path": "/static/uploads/wedding_bands.jpg",
            "jeweler_id": jewelers[1].id,
            "category_names": ["Rings", "Wedding Bands"]
        },
        {
            "name": "Sapphire Pendant Necklace",
            "material": "White Gold",
            "karat": "18k",
            "weight": 8.5,
            "price": 5600.00,
            "stock_quantity": 4,
            "description": "A breathtaking 18k white gold pendant featuring a 2-carat Ceylon sapphire in a vintage-inspired milgrain setting with diamond accents.",
            "image_path": "/static/uploads/pendant1.jpg",
            "jeweler_id": jewelers[2].id,
            "category_names": ["Necklaces", "Pendants"]
        },
        {
            "name": "Rose Gold Infinity Bracelet",
            "material": "Rose Gold",
            "karat": "14k",
            "weight": 5.0,
            "price": 1850.00,
            "stock_quantity": 8,
            "description": "A delicate 14k rose gold bracelet featuring an infinity symbol pendant with embedded diamonds. Adjustable chain for perfect fit.",
            "image_path": "/static/uploads/bracelet2.jpg",
            "jeweler_id": jewelers[1].id,
            "category_names": ["Bracelets", "Charm Bracelets"]
        },
        {
            "name": "Art Deco Emerald Ring",
            "material": "Platinum",
            "karat": None,
            "weight": 6.0,
            "price": 15000.00,
            "stock_quantity": 1,
            "description": "A rare Art Deco style platinum ring featuring a 1.8-carat Colombian emerald with geometric diamond accents. A true collector's piece.",
            "image_path": "/static/uploads/ring2.jpg",
            "jeweler_id": jewelers[0].id,
            "category_names": ["Rings"]
        },
        {
            "name": "Diamond Hoop Earrings",
            "material": "Gold",
            "karat": "18k",
            "weight": 4.0,
            "price": 4100.00,
            "stock_quantity": 6,
            "description": "Classic 18k gold hoop earrings paved with brilliant-cut diamonds. Secure hinged closure. Perfect for everyday elegance.",
            "image_path": "/static/uploads/earrings2.jpg",
            "jeweler_id": jewelers[2].id,
            "category_names": ["Earrings"]
        },
        {
            "name": "Vintage Charm Necklace",
            "material": "Silver",
            "karat": "925",
            "weight": 12.0,
            "price": 750.00,
            "stock_quantity": 15,
            "description": "A beautiful sterling silver necklace with vintage-inspired charms including a locket, key, and heart. Perfect for layering.",
            "image_path": "/static/uploads/necklace2.jpg",
            "jeweler_id": jewelers[1].id,
            "category_names": ["Necklaces"]
        }
    ]
    
    products = []
    for p_data in products_data:
        category_names = p_data.pop("category_names")
        product_categories = db.query(Category).filter(Category.name.in_(category_names)).all()
        
        product = Product(
            **p_data,
            categories=product_categories
        )
        db.add(product)
        db.flush()
        
        products.append(product)
    
    db.commit()
    print(f"Added {len(products)} products.")
    return products


def run_seeder():
    print("=" * 50)
    print("Starting Database Seeder...")
    print("=" * 50)
    
    create_tables()
    db = SessionLocal()
    
    try:
        clear_database(db)
        jewelers = seed_jewelers(db)
        users = seed_users(db)
        categories = seed_categories(db)
        payment_methods = seed_payment_methods(db)
        products = seed_products(db, jewelers, categories)
        
        print("\n" + "=" * 50)
        print("Seeding completed successfully!")
        print("=" * 50)
        print("\nSummary:")
        print(f"  - {len(jewelers)} Jewelers (Admin)")
        print(f"  - {len(users)} Users (including 1 admin)")
        print(f"  - {len(categories)} Categories")
        print(f"  - {len(payment_methods)} Payment Methods")
        print(f"  - {len(products)} Products")
        print("\nAdmin Login Credentials:")
        print("  Username: admin")
        print("  Password: admin123")
        print("\nRegular User Login Credentials:")
        print("  Username: john_doe")
        print("  Password: password123")
        print("=" * 50)
        
    except Exception as e:
        print(f"Error during seeding: {e}")
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    run_seeder()
