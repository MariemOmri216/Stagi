from database import SessionLocal
from models import User, Entreprise
from auth import hash_password

db = SessionLocal()

try:
    email = "vermeg@example.com"

    entreprise = db.query(Entreprise).filter_by(
        nom="VERMEG"
    ).first()

    if not entreprise:
        print("Entreprise introuvable")

    elif entreprise.user_id is not None:
        print("Entreprise déjà associée à un compte")

    elif db.query(User).filter_by(email=email).first():
        print("Email déjà utilisé")

    else:
        user = User(
            email=email,
            password_hash=hash_password("Demo2026Vermeg!"),
            role="entreprise"
        )

        db.add(user)
        db.flush()

        entreprise.user_id = user.id

        db.commit()

        print("Compte entreprise créé avec succès")

except Exception as e:
    db.rollback()
    print(e)

finally:
    db.close()