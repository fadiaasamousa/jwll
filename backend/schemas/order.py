from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel
from models.models import OrderStatus


class OrderItemBase(BaseModel):
    product_id: int
    quantity: int = 1


class OrderItemResponse(BaseModel):
    id: int
    product_id: int
    quantity: int
    unit_price: float
    subtotal: float
    product_name: Optional[str] = None
    
    class Config:
        from_attributes = True


class OrderBase(BaseModel):
    payment_method_id: int
    shipping_address: Optional[str] = None
    transfer_receipt: Optional[str] = None


class OrderCreate(OrderBase):
    pass


class OrderUpdate(BaseModel):
    status: Optional[OrderStatus] = None
    shipping_address: Optional[str] = None
    transfer_receipt: Optional[str] = None


class OrderResponse(BaseModel):
    id: int
    user_id: int
    payment_method_id: int
    order_date: datetime
    status: OrderStatus
    total_amount: float
    shipping_address: Optional[str]
    transfer_receipt: Optional[str]
    items: List[OrderItemResponse] = []
    
    class Config:
        from_attributes = True


class OrderListResponse(BaseModel):
    id: int
    order_date: datetime
    status: OrderStatus
    total_amount: float
    
    class Config:
        from_attributes = True
