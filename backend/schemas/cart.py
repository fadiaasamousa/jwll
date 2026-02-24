from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel
from schemas.product import ProductResponse


class CartItemBase(BaseModel):
    product_id: int
    quantity: int = 1


class CartItemCreate(CartItemBase):
    pass


class CartItemUpdate(BaseModel):
    quantity: int


class CartItemResponse(CartItemBase):
    id: int
    cart_id: int
    product: ProductResponse
    
    class Config:
        from_attributes = True


class CartResponse(BaseModel):
    id: int
    user_id: int
    updated_at: datetime
    items: List[CartItemResponse] = []
    total: float = 0
    
    class Config:
        from_attributes = True
