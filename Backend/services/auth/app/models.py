from datetime import datetime

def create_user(db, name, phone, email, password_hash, password_length: int):
    user = {
        "name": name,
        "phone": phone,
        "email": email,
        "password_hash": password_hash,
        "password_length": int(password_length),
        "created_at": datetime.utcnow(),
        "last_login_at": None
    }
    return db.users.insert_one(user)

def find_user_by_email(db, email):
    return db.users.find_one({"email": email})
