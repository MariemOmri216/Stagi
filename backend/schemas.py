from pydantic import BaseModel, EmailStr, Field
from typing import Literal, Optional


class RegisterRequest(BaseModel):
    nom: str
    email: EmailStr
    password: str = Field(min_length=8)
    role: Literal["etudiant", "entreprise"]
    universite: Optional[str] = None
    specialite: Optional[str] = None
    entreprise_id: Optional[int] = None


class LoginRequest(BaseModel):
    email: EmailStr
    password: str