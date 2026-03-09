import os
from datetime import timedelta

MONGO_URI = os.getenv("MONGO_URI")
SECRET_KEY = os.getenv("SECRET_KEY")
PEPPER = os.getenv("PEPPER", "")
RESET_TOKEN_EXPIRY = timedelta(hours=1)
