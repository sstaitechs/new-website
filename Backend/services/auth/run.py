from flask import Flask
import os
from flask_cors import CORS
from dotenv import load_dotenv
from pymongo import MongoClient
from argon2 import PasswordHasher
from authlib.integrations.flask_client import OAuth

from app.routes import bp as auth_bp
from app.config import MONGO_URI


def create_app() -> Flask:
	# Loading env
	load_dotenv()
	dotenv_path = os.path.join(os.path.dirname(__file__), "OAuth2", ".env")
	if os.path.exists(dotenv_path):
		load_dotenv(dotenv_path)
	app = Flask(__name__)
	#session_secret for OAuth state handling
	app.secret_key = os.getenv("SECRET_KEY") or "dev-secret-change-me"

	# Init services-DB and password hasher
	if not MONGO_URI:
		raise RuntimeError("MONGO_URI is not set")
	client = MongoClient(MONGO_URI)
	app.db = client.get_default_database() if client.address else client.ai_crm

	#schema validator 
	try:
		validator = {
			"$jsonSchema": {
				"bsonType": "object",
				"required": ["name", "phone", "email", "password_hash", "password_length", "created_at"],
				"properties": {
					"name": {"bsonType": "string", "minLength": 1},
					"phone": {"bsonType": "string", "minLength": 1},
					"email": {"bsonType": "string", "minLength": 3},
					"password_hash": {"bsonType": "string", "minLength": 1},
					"password_length": {"bsonType": "int", "minimum": 8},
					"created_at": {"bsonType": "date"},
					"last_login_at": {"bsonType": ["date", "null"]}
				}
			}
		}
		#updating database collection
		db = app.db
		collections = db.list_collection_names()
		if "users" in collections:
			db.command({
				"collMod": "users",
				"validator": validator,
				"validationLevel": "moderate"
			})
		else:
			db.create_collection("users", validator=validator, validationLevel="moderate")
	except Exception:
		#startup failure 
		pass
	app.ph = PasswordHasher()

	# OAuth2 call 
	oauth = OAuth(app)
	oauth.register(
		name="google",
		client_id=os.getenv("GOOGLE_CLIENT_ID"),
		client_secret=os.getenv("GOOGLE_CLIENT_SECRET"),
		server_metadata_url="https://accounts.google.com/.well-known/openid-configuration",
		client_kwargs={"scope": "openid email profile"},
	)
	app.oauth = oauth

	#OAuth env
	if not os.getenv("GOOGLE_CLIENT_ID") or not os.getenv("GOOGLE_CLIENT_SECRET"):
		print("[WARN] GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET not set.")
	if not os.getenv("GOOGLE_REDIRECT_URI"):
		print("[INFO] GOOGLE_REDIRECT_URI not set; will use url_for callback URL.")

	#blueprints
	app.register_blueprint(auth_bp)

	#CORS 
	CORS(app, resources={r"/*": {"origins": ["http://localhost:8080", "http://127.0.0.1:8080"]}})

	@app.get("/health")
	def health():
		return {"status": "ok"}

	return app


app = create_app()

if __name__ == "__main__":
	app.run(host="0.0.0.0", port=8000)
