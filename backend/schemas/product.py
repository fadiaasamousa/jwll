from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel


class PaymentMethodBase(BaseModel):
    method_name: str
    qr_code_image: Optional[str] = None
    is_active: bool = True
    notes: Optional[str] = None


class PaymentMethodCreate(PaymentMethodBase):
    pass


class PaymentMethodUpdate(BaseModel):
    method_name: Optional[str] = None
    qr_code_image: Optional[str] = None
    is_active: Optional[bool] = None
    notes: Optional[str] = None


class PaymentMethodResponse(PaymentMethodBase):
    id: int
    
    class Config:
        from_attributes = True


class CategoryBase(BaseModel):
    name: str
    parent_id: Optional[int] = None


class CategoryCreate(CategoryBase):
    pass


class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    parent_id: Optional[int] = None


class CategoryResponse(CategoryBase):
    id: int
    
    class Config:
        from_attributes = True


class CategoryTreeResponse(CategoryResponse):
    subcategories: List['CategoryTreeResponse'] = []


class ProductImageBase(BaseModel):
    image_path: str
    display_order: int = 0


class ProductImageCreate(ProductImageBase):
    pass


class ProductImageResponse(ProductImageBase):
    id: int
    product_id: int
    
    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    name: str
    material: str
    karat: Optional[str] = None
    weight: Optional[float] = None
    price: float
    stock_quantity: int = 0
    description: Optional[str] = None
    image_path: Optional[str] = None


class ProductCreate(ProductBase):
    jeweler_id: int
    category_ids: List[int] = []


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    material: Optional[str] = None
    karat: Optional[str] = None
    weight: Optional[float] = None
    price: Optional[float] = None
    stock_quantity: Optional[int] = None
    description: Optional[str] = None
    image_path: Optional[str] = None
    category_ids: Optional[List[int]] = None


class ProductResponse(ProductBase):
    id: int
    jeweler_id: int
    created_at: datetime
    categories: List[CategoryResponse] = []
    images: List[ProductImageResponse] = []
    
    class Config:
        from_attributes = True


class ProductListResponse(BaseModel):
    id: int
    name: str
    material: str
    karat: Optional[str]
    price: float
    image_path: Optional[str]
    jeweler_name: Optional[str] = None
    
    class Config:
        from_attributes = True
