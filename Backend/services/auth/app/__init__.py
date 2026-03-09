from flask import Flask
from dotenv import load_dotenv
import os
from pymongo import MongoClient
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from argon2 import PasswordHasher
from authlib.integrations.flask_client import OAuth

load_dotenv()

def create_app():
    app = Flask(__name__)
    app.config.from_mapping(SECRET_KEY=os.getenv("SECRET_KEY"))
    client = MongoClient(os.getenv("MONGO_URI"))
    db = client.get_database()
    app.db = db
    ph = PasswordHasher(time_cost=int(os.getenv("ARGON2_TIME",2)), memory_cost=int(os.getenv("ARGON2_MEMORY",102400)), parallelism=int(os.getenv("ARGON2_PARALLELISM",8)))
    app.ph = ph
    limiter = Limiter(key_func=get_remote_address, default_limits=[os.getenv("RATE_LIMIT","10 per minute")])
    limiter.init_app(app)
    # Configure OAuth (Google)
    oauth = OAuth(app)
    oauth.register(
        name='google',
        client_id=os.getenv('GOOGLE_CLIENT_ID'),
        client_secret=os.getenv('GOOGLE_CLIENT_SECRET'),
        server_metadata_url='https://accounts.google.com/.well-known/openid-configuration',
        client_kwargs={'scope': 'openid email profile'}
    )
    app.oauth = oauth
    from .routes import bp
    app.register_blueprint(bp)
    return app
