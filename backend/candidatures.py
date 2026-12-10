import jwt

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPBearer
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Literal

from database import get_db
from models import User, Etudiant, Entreprise, Candidature
from auth import SECRET_KEY, ALGORITHM

router = APIRouter()
security = HTTPBearer()


class CandidatureRequest(BaseModel):
    entreprise: str
    message: str


class StatutRequest(BaseModel):
    statut: Literal["En attente", "Acceptée", "Refusée"]


def get_current_user(
    credentials=Depends(security),
    db: Session = Depends(get_db)
):
    try:
        payload = jwt.decode(
            credentials.credentials,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        user = db.get(User, int(payload["sub"]))

        if not user:
            raise ValueError()

        return user

    except (jwt.InvalidTokenError, ValueError, KeyError):
        raise HTTPException(401, "Session invalide")


@router.post("/candidatures")
def postuler(
    data: CandidatureRequest,
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role != "etudiant":
        raise HTTPException(403, "Accès étudiant requis")

    etudiant = db.query(Etudiant).filter_by(
        user_id=user.id
    ).first()

    entreprise = db.query(Entreprise).filter_by(
        nom=data.entreprise
    ).first()

    if not etudiant or not entreprise:
        raise HTTPException(404, "Profil ou entreprise introuvable")

    if not data.message.strip():
        raise HTTPException(400, "Message obligatoire")

    candidature = Candidature(
        etudiant_id=etudiant.id,
        entreprise_id=entreprise.id,
        message=data.message,
        statut="En attente"
    )

    db.add(candidature)
    db.commit()

    return {"message": "Candidature envoyée avec succès"}


@router.get("/candidatures/etudiant")
def mes_candidatures(
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role != "etudiant":
        raise HTTPException(403, "Accès interdit")

    etudiant = db.query(Etudiant).filter_by(
        user_id=user.id
    ).first()

    if not etudiant:
        raise HTTPException(404, "Profil introuvable")

    candidatures = db.query(Candidature).filter_by(
        etudiant_id=etudiant.id
    ).all()

    return [
        {
            "id": c.id,
            "entreprise": db.get(
                Entreprise, c.entreprise_id
            ).nom,
            "message": c.message,
            "statut": c.statut,
            "date": c.date_candidature
        }
        for c in candidatures
    ]


@router.get("/candidatures/entreprise")
def candidatures_recues(
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role != "entreprise":
        raise HTTPException(403, "Accès interdit")

    entreprise = db.query(Entreprise).filter_by(
        user_id=user.id
    ).first()

    if not entreprise:
        raise HTTPException(404, "Profil introuvable")

    candidatures = db.query(Candidature).filter_by(
        entreprise_id=entreprise.id
    ).all()

    resultat = []

    for c in candidatures:
        etudiant = db.get(Etudiant, c.etudiant_id)
        compte = db.get(User, etudiant.user_id)

        resultat.append({
            "id": c.id,
            "nom": etudiant.nom,
            "email": compte.email,
            "universite": etudiant.universite,
            "specialite": etudiant.specialite,
            "message": c.message,
            "statut": c.statut,
            "date": c.date_candidature
        })

    return resultat


@router.patch("/candidatures/{id}/statut")
def changer_statut(
    id: int,
    data: StatutRequest,
    user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user.role != "entreprise":
        raise HTTPException(403, "Accès interdit")

    entreprise = db.query(Entreprise).filter_by(
        user_id=user.id
    ).first()

    if not entreprise:
        raise HTTPException(404, "Profil introuvable")

    candidature = db.query(Candidature).filter_by(
        id=id,
        entreprise_id=entreprise.id
    ).first()

    if not candidature:
        raise HTTPException(404, "Candidature introuvable")

    candidature.statut = data.statut
    db.commit()

    return {"message": "Statut modifié"}