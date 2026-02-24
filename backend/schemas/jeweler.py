from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class JewelerBase(BaseModel):
    name: str
    shop_name: str
    bio: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    email: str


class JewelerCreate(JewelerBase):
    pass


class JewelerUpdate(BaseModel):
    name: Optional[str] = None
    shop_name: Optional[str] = None
    bio: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None


class JewelerResponse(JewelerBase):
    id: int
    rating: float
    created_at: datetime
    
    class Config:
        from_attributes = True
