from contextlib import asynccontextmanager
from collections.abc import AsyncIterator

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import text
from sqlalchemy.exc import IntegrityError

from database import Base, engine, get_db
from models import User, Etudiant, Entreprise
from schemas import RegisterRequest, LoginRequest
from entreprises import seed_enterprises
from auth import (
    hash_password,
    verify_password,
    create_access_token
)


@asynccontextmanager
async def lifespan(_app: FastAPI) -> AsyncIterator[None]:
    Base.metadata.create_all(bind=engine)
    if engine.dialect.name == "sqlite":
        seed_enterprises()
    yield


app = FastAPI(title="Stagi API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def accueil():
    return {
        "application": "Stagi",
        "status": "Backend opérationnel"
    }


@app.get("/test-db")
def test_database():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "success",
            "message": "PostgreSQL connecté avec succès"
        }

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Connexion PostgreSQL impossible"
        )


@app.get("/entreprises")
def get_entreprises(db: Session = Depends(get_db)):
    entreprises = db.query(Entreprise).all()

    return [
        {
            "id": e.id,
            "nom": e.nom,
            "domaine": e.domaine,
            "ville": e.ville,
            "description": e.description,
            "site_web": e.site_web
        }
        for e in entreprises
    ]


@app.post("/register")
def register(data: RegisterRequest, db: Session = Depends(get_db)):

    email = data.email.strip().lower()

    existing = db.query(User).filter(
        User.email == email
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Cet email est déjà utilisé"
        )

    if data.role == "entreprise":
        raise HTTPException(
            status_code=403,
            detail="Compte entreprise soumis à validation"
        )

    if not data.universite or not data.specialite:
        raise HTTPException(
            status_code=400,
            detail="Université et spécialité obligatoires"
        )

    try:
        user = User(
            email=email,
            password_hash=hash_password(data.password),
            role=data.role
        )

        db.add(user)
        db.flush()

        etudiant = Etudiant(
            user_id=user.id,
            nom=data.nom,
            universite=data.universite,
            specialite=data.specialite
        )

        db.add(etudiant)
        db.commit()
        db.refresh(user)

        return {
            "message": "Compte créé avec succès",
            "user_id": user.id,
            "role": user.role
        }

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Impossible de créer ce compte"
        )


@app.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):

    email = data.email.strip().lower()

    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user or not verify_password(
        data.password,
        user.password_hash
    ):
        raise HTTPException(
            status_code=401,
            detail="Email ou mot de passe incorrect"
        )

    if user.role == "etudiant":
        profil = db.query(Etudiant).filter(
            Etudiant.user_id == user.id
        ).first()
    else:
        profil = db.query(Entreprise).filter(
            Entreprise.user_id == user.id
        ).first()

    if not profil:
        raise HTTPException(
            status_code=403,
            detail="Profil non disponible"
        )

    token = create_access_token(user.id, user.role)

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "nom": profil.nom,
            "email": user.email,
            "role": user.role
        }
    }
from candidatures import router as candidatures_router

app.include_router(candidatures_router)
from profil import router as profil_router

app.include_router(profil_router)