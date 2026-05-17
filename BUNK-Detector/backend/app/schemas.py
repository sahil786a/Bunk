from pydantic import BaseModel

class RegisterSchema(BaseModel):
    name: str
    roll_no: str
    phone: str
    email: str
    device_id: str

class LoginSchema(BaseModel):
    roll_no: str
    device_id: str