from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from models.models import Product, Category, ProductImage, Jeweler
from schemas.product import (
    ProductCreate, ProductUpdate, ProductResponse, ProductListResponse,
    CategoryCreate, CategoryResponse, CategoryTreeResponse
)

router = APIRouter(prefix="/api/products", tags=["Products"])


@router.get("/", response_model=List[ProductListResponse])
def get_products(
    category_id: Optional[int] = None,
    material: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db)
):
    query = db.query(Product).join(Jeweler, isouter=True)
    
    if category_id:
        query = query.join(Product.categories).filter(Category.id == category_id)
    if material:
        query = query.filter(Product.material.ilike(f"%{material}%"))
    if min_price is not None:
        query = query.filter(Product.price >= min_price)
    if max_price is not None:
        query = query.filter(Product.price <= max_price)
    
    products = query.offset(skip).limit(limit).all()
    
    result = []
    for p in products:
        product_dict = {
            "id": p.id,
            "name": p.name,
            "material": p.material,
            "karat": p.karat,
            "price": p.price,
            "image_path": p.image_path,
            "jeweler_name": p.jeweler.shop_name if p.jeweler else None
        }
        result.append(ProductListResponse(**product_dict))
    
    return result


@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    return product


@router.get("/categories/", response_model=List[CategoryResponse])
def get_categories(db: Session = Depends(get_db)):
    return db.query(Category).all()


@router.get("/categories/tree", response_model=List[CategoryTreeResponse])
def get_categories_tree(db: Session = Depends(get_db)):
    categories = db.query(Category).filter(Category.parent_id == None).all()
    return categories
