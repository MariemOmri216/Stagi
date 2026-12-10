from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
    UniqueConstraint,
    func,
)

from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    email = Column(String(320), nullable=False, unique=True, index=True)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(30), nullable=False)


class Etudiant(Base):
    __tablename__ = "etudiants"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, unique=True)
    nom = Column(String(200), nullable=False)
    universite = Column(String(200), nullable=False)
    specialite = Column(String(200), nullable=False)
    telephone = Column(String(50), nullable=False, default="")
    ville = Column(String(100), nullable=False, default="")
    bio = Column(Text, nullable=False, default="")
    competences = Column(Text, nullable=False, default="")


class Entreprise(Base):
    __tablename__ = "entreprises"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, unique=True)
    nom = Column(String(200), nullable=False, unique=True, index=True)
    domaine = Column(String(150), nullable=False, default="")
    ville = Column(String(100), nullable=False, default="")
    description = Column(Text, nullable=False, default="")
    site_web = Column(String(500), nullable=False, default="")


class Candidature(Base):
    __tablename__ = "candidatures"

    id = Column(Integer, primary_key=True)
    etudiant_id = Column(Integer, ForeignKey("etudiants.id"), nullable=False)
    entreprise_id = Column(Integer, ForeignKey("entreprises.id"), nullable=False)
    message = Column(Text, nullable=False)
    statut = Column(String(30), nullable=False, default="En attente")
    date_candidature = Column(DateTime(timezone=True), nullable=False, server_default=func.now())


class Favori(Base):
    __tablename__ = "favoris"
    __table_args__ = (
        UniqueConstraint("etudiant_id", "entreprise_id"),
    )

    id = Column(Integer, primary_key=True)
    etudiant_id = Column(Integer, ForeignKey("etudiants.id"), nullable=False)
    entreprise_id = Column(Integer, ForeignKey("entreprises.id"), nullable=False)
