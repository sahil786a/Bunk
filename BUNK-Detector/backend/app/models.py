from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String(100))
    roll_no = Column(String(50), unique=True)
    phone = Column(String(20))
    email = Column(String(100))
    device_id = Column(String(255))
    approve = Column(String(10), default="NO")   # 👈 NEW
    created_at = Column(DateTime, default=datetime.utcnow)

class Attendance(Base):
    __tablename__ = "attendance"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer)
    lat = Column(Float)
    lon = Column(Float)
    status = Column(String(20))
    created_at = Column(DateTime, default=datetime.utcnow)

class Rectangle(Base):
    __tablename__ = "rectangle"
    id = Column(Integer, primary_key=True)