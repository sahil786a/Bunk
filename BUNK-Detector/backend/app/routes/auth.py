from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..models import User
from ..utils.jwt_handler import create_token
from ..schemas import RegisterSchema, LoginSchema

router = APIRouter()

def get_db():
    db = SessionLocal()
    try: yield db
    finally: db.close()

@router.post("/register")
def register(data: RegisterSchema, db: Session = Depends(get_db)):

    existing = db.query(User).filter(User.roll_no == data.roll_no).first()
    if existing:
        return {"error": "User already exists"}

    user = User(
        name=data.name,
        roll_no=data.roll_no,
        phone=data.phone,
        email=data.email,
        device_id=data.device_id,
        approve="NO"   # 👈 backend force करेगा
    )

    db.add(user)
    db.commit()

    return {
        "msg": "registered",
        "approve": "NO"
    }

@router.post("/login")
def login(data: LoginSchema, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.roll_no == data.roll_no).first()

    if not user or user.device_id != data.device_id:
        return {"error": "Invalid device"}

    token = create_token({"user_id": user.id})
    return {"token": token}