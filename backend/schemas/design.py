from datetime import datetime
from typing import Optional, Dict, Any
from pydantic import BaseModel
from models.models import DesignRequestStatus


class AIDesignRequest(BaseModel):
    type: str
    color: str
    shape: str
    material: str
    karat: str
    gemstone_type: str
    gemstone_color: str


class UserGeneratedDesignBase(BaseModel):
    selected_options: Dict[str, Any]


class UserGeneratedDesignCreate(UserGeneratedDesignBase):
    pass


class UserGeneratedDesignResponse(BaseModel):
    id: int
    user_id: int
    selected_options: Dict[str, Any]
    generated_image_url: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True


class DesignRequestBase(BaseModel):
    jeweler_id: Optional[int] = None
    generated_design_id: Optional[int] = None
    description: Optional[str] = None
    attachment_url: Optional[str] = None
    estimated_budget: Optional[float] = None


class DesignRequestCreate(DesignRequestBase):
    pass


class DesignRequestUpdate(BaseModel):
    jeweler_id: Optional[int] = None
    description: Optional[str] = None
    attachment_url: Optional[str] = None
    estimated_budget: Optional[float] = None
    jeweler_price_offer: Optional[float] = None
    status: Optional[DesignRequestStatus] = None


class DesignRequestResponse(BaseModel):
    id: int
    user_id: int
    jeweler_id: Optional[int]
    generated_design_id: Optional[int]
    request_date: datetime
    description: Optional[str]
    attachment_url: Optional[str]
    estimated_budget: Optional[float]
    jeweler_price_offer: Optional[float]
    status: DesignRequestStatus
    
    class Config:
        from_attributes = True
