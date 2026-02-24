import os
import base64
import json
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from models.models import User, UserGeneratedDesign, DesignRequest, Jeweler
from schemas.design import (
    AIDesignRequest, UserGeneratedDesignResponse,
    DesignRequestCreate, DesignRequestResponse
)
from auth import get_current_user
from config import settings

router = APIRouter(prefix="/api/ai", tags=["AI Design"])

try:
    import google.generativeai as genai
    if settings.GEMINI_API_KEY:
        genai.configure(api_key=settings.GEMINI_API_KEY)
except ImportError:
    genai = None


def construct_design_prompt(design_data: AIDesignRequest) -> str:
    gemstone_part = ""
    if design_data.gemstone_type and design_data.gemstone_type.lower() != "none":
        gemstone_part = f"with a {design_data.gemstone_color} {design_data.gemstone_type} gemstone"
    
    prompt = f"""
    Create a hyper-realistic, professional jewelry photograph of a stunning {design_data.type.lower()}.
    
    Design Specifications:
    - Type: {design_data.type}
    - Material: {design_data.karat} {design_data.material}
    - Color: {design_data.color}
    - Shape: {design_data.shape}
    {f'- Gemstone: {design_data.gemstone_type} in {design_data.gemstone_color} color' if gemstone_part else '- No gemstone'}
    
    Photography Style:
    - Professional studio lighting
    - Clean white or black background
    - Macro photography showing intricate details
    - Reflection and sparkle effects on the metal
    - Luxury jewelry catalog quality
    - High-end advertising photography style
    
    The jewelry should appear elegant, luxurious, and meticulously crafted.
    Focus on the metal's luster, any engravings or patterns, and the brilliance of any gemstones.
    """
    
    return prompt.strip()


@router.post("/generate-design", response_model=UserGeneratedDesignResponse, status_code=status.HTTP_201_CREATED)
async def generate_design(
    design_data: AIDesignRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if not genai:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Google Gemini API is not configured"
        )
    
    if not settings.GEMINI_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="GEMINI_API_KEY is not set in environment"
        )
    
    prompt = construct_design_prompt(design_data)
    
    try:
        model = genai.GenerativeModel('gemini-2.0-flash-exp')
        
        response = await model.generate_content_async(prompt)
        
        image_url = None
        
        if response.candidates and response.candidates[0].content.parts:
            for part in response.candidates[0].content.parts:
                if hasattr(part, 'inline_data') and part.inline_data:
                    image_data = base64.b64decode(part.inline_data.data)
                    
                    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
                    filename = f"design_{current_user.id}_{timestamp}.png"
                    filepath = os.path.join("static", "generated_designs", filename)
                    
                    os.makedirs(os.path.dirname(filepath), exist_ok=True)
                    
                    with open(filepath, 'wb') as f:
                        f.write(image_data)
                    
                    image_url = f"/static/generated_designs/{filename}"
                    break
        
        if not image_url:
            image_url = "/static/generated_designs/placeholder.png"
        
        new_design = UserGeneratedDesign(
            user_id=current_user.id,
            selected_options=design_data.model_dump(),
            generated_image_url=image_url
        )
        db.add(new_design)
        db.commit()
        db.refresh(new_design)
        
        return new_design
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating design: {str(e)}"
        )


@router.get("/my-designs", response_model=list[UserGeneratedDesignResponse])
def get_my_designs(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    designs = db.query(UserGeneratedDesign).filter(
        UserGeneratedDesign.user_id == current_user.id
    ).order_by(UserGeneratedDesign.created_at.desc()).all()
    return designs


@router.get("/designs/{design_id}", response_model=UserGeneratedDesignResponse)
def get_design(
    design_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    design = db.query(UserGeneratedDesign).filter(
        UserGeneratedDesign.id == design_id,
        UserGeneratedDesign.user_id == current_user.id
    ).first()
    
    if not design:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Design not found"
        )
    
    return design


@router.post("/design-requests", response_model=DesignRequestResponse, status_code=status.HTTP_201_CREATED)
def create_design_request(
    request_data: DesignRequestCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if request_data.generated_design_id:
        design = db.query(UserGeneratedDesign).filter(
            UserGeneratedDesign.id == request_data.generated_design_id,
            UserGeneratedDesign.user_id == current_user.id
        ).first()
        if not design:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Generated design not found"
            )
    
    if request_data.jeweler_id:
        jeweler = db.query(Jeweler).filter(Jeweler.id == request_data.jeweler_id).first()
        if not jeweler:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Jeweler not found"
            )
    
    new_request = DesignRequest(
        user_id=current_user.id,
        **request_data.model_dump()
    )
    db.add(new_request)
    db.commit()
    db.refresh(new_request)
    
    return new_request


@router.get("/my-design-requests", response_model=list[DesignRequestResponse])
def get_my_design_requests(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    requests = db.query(DesignRequest).filter(
        DesignRequest.user_id == current_user.id
    ).order_by(DesignRequest.request_date.desc()).all()
    return requests