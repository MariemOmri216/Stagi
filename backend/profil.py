from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import get_db
from models import Etudiant
from candidatures import get_current_user

router = APIRouter()


class ProfilRequest(BaseModel):
    nom: str
    universite: str
    specialite: str
    telephone: str = ""
    ville: str = ""
    bio: str = ""
    competences: str = ""


@router.get("/profil/etudiant")
def get_profil(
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

    return {
        "nom": etudiant.nom,
        "email": user.email,
        "universite": etudiant.universite,
        "specialite": etudiant.specialite,
        "telephone": etudiant.telephone or "",
        "ville": etudiant.ville or "",
        "bio": etudiant.bio or "",
        "competences": etudiant.competences or ""
    }


@router.put("/profil/etudiant")
def modifier_profil(
    data: ProfilRequest,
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

    for champ, valeur in data.model_dump().items():
        setattr(etudiant, champ, valeur)

    db.commit()

    return {"message": "Profil modifié avec succès"}