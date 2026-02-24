from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from models.models import (
    Product, Category, ProductImage, PaymentMethod, Order, OrderItem,
    Jeweler, User, UserGeneratedDesign, DesignRequest
)
from schemas.product import (
    ProductCreate, ProductUpdate, ProductResponse,
    CategoryCreate, CategoryResponse,
    PaymentMethodCreate, PaymentMethodResponse, PaymentMethodUpdate
)
from schemas.order import OrderResponse, OrderUpdate
from schemas.design import DesignRequestResponse, DesignRequestUpdate
from auth import get_current_admin_user

router = APIRouter(prefix="/api/admin", tags=["Admin"])


@router.post("/products", response_model=ProductResponse, status_code=status.HTTP_201_CREATED)
def create_product(
    product_data: ProductCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    jeweler = db.query(Jeweler).filter(Jeweler.id == product_data.jeweler_id).first()
    if not jeweler:
        raise HTTPException(status_code=404, detail="Jeweler not found")
    
    categories = db.query(Category).filter(Category.id.in_(product_data.category_ids)).all()
    
    new_product = Product(
        jeweler_id=product_data.jeweler_id,
        name=product_data.name,
        material=product_data.material,
        karat=product_data.karat,
        weight=product_data.weight,
        price=product_data.price,
        stock_quantity=product_data.stock_quantity,
        description=product_data.description,
        image_path=product_data.image_path,
        categories=categories
    )
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product


@router.put("/products/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    product_data: ProductUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    update_data = product_data.model_dump(exclude_unset=True)
    
    if "category_ids" in update_data:
        categories = db.query(Category).filter(Category.id.in_(update_data["category_ids"])).all()
        product.categories = categories
        del update_data["category_ids"]
    
    for field, value in update_data.items():
        setattr(product, field, value)
    
    db.commit()
    db.refresh(product)
    return product


@router.delete("/products/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    db.delete(product)
    db.commit()
    return None


@router.post("/categories", response_model=CategoryResponse, status_code=status.HTTP_201_CREATED)
def create_category(
    category_data: CategoryCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    if category_data.parent_id:
        parent = db.query(Category).filter(Category.id == category_data.parent_id).first()
        if not parent:
            raise HTTPException(status_code=404, detail="Parent category not found")
    
    new_category = Category(
        name=category_data.name,
        parent_id=category_data.parent_id
    )
    db.add(new_category)
    db.commit()
    db.refresh(new_category)
    return new_category


@router.delete("/categories/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_category(
    category_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    category = db.query(Category).filter(Category.id == category_id).first()
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    
    db.delete(category)
    db.commit()
    return None


@router.post("/payment-methods", response_model=PaymentMethodResponse, status_code=status.HTTP_201_CREATED)
def create_payment_method(
    method_data: PaymentMethodCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    new_method = PaymentMethod(**method_data.model_dump())
    db.add(new_method)
    db.commit()
    db.refresh(new_method)
    return new_method


@router.put("/payment-methods/{method_id}", response_model=PaymentMethodResponse)
def update_payment_method(
    method_id: int,
    method_data: PaymentMethodUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    method = db.query(PaymentMethod).filter(PaymentMethod.id == method_id).first()
    if not method:
        raise HTTPException(status_code=404, detail="Payment method not found")
    
    for field, value in method_data.model_dump(exclude_unset=True).items():
        setattr(method, field, value)
    
    db.commit()
    db.refresh(method)
    return method


@router.delete("/payment-methods/{method_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_payment_method(
    method_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    method = db.query(PaymentMethod).filter(PaymentMethod.id == method_id).first()
    if not method:
        raise HTTPException(status_code=404, detail="Payment method not found")
    
    db.delete(method)
    db.commit()
    return None


@router.get("/orders", response_model=List[OrderResponse])
def get_all_orders(
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    return db.query(Order).all()


@router.put("/orders/{order_id}", response_model=OrderResponse)
def update_order_status(
    order_id: int,
    order_data: OrderUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    order = db.query(Order).filter(Order.id == order_id).first()
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    for field, value in order_data.model_dump(exclude_unset=True).items():
        setattr(order, field, value)
    
    db.commit()
    db.refresh(order)
    return order


@router.get("/design-requests", response_model=List[DesignRequestResponse])
def get_all_design_requests(
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    return db.query(DesignRequest).all()


@router.put("/design-requests/{request_id}", response_model=DesignRequestResponse)
def update_design_request(
    request_id: int,
    request_data: DesignRequestUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin_user)
):
    design_request = db.query(DesignRequest).filter(DesignRequest.id == request_id).first()
    if not design_request:
        raise HTTPException(status_code=404, detail="Design request not found")
    
    for field, value in request_data.model_dump(exclude_unset=True).items():
        setattr(design_request, field, value)
    
    db.commit()
    db.refresh(design_request)
    return design_request
