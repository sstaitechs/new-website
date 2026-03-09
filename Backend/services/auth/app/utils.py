import os,base64,hashlib
from datetime import datetime, timedelta
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError

def hash_password(ph: PasswordHasher, password: str) -> str:
    pepper = os.getenv("PEPPER", "")
    return ph.hash(password + pepper)

def verify_password(ph: PasswordHasher, stored: str, password: str) -> bool:
    pepper = os.getenv("PEPPER", "")
    try:
        return ph.verify(stored, password + pepper)
    except VerifyMismatchError:
        return False

def make_reset_token():
    raw = base64.urlsafe_b64encode(os.urandom(32)).decode()
    hashed = hashlib.sha256(raw.encode()).hexdigest()
    expires = datetime.utcnow() + timedelta(hours=1)
    return raw, hashed, expires
