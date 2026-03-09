from flask import Blueprint, request, jsonify, current_app, redirect, url_for
import os
from .utils import hash_password, verify_password
from .models import create_user, find_user_by_email
from datetime import datetime

bp = Blueprint('auth', __name__)

@bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    name = (data.get('name') or '').strip()
    phone = (data.get('phone') or '').strip()
    email = (data.get('email') or '').strip().lower()
    password = data.get('password') or ''
    #Require phone and accept passwords 
    if not name or not phone or not email or not password or len(password) < 8:
        return jsonify({'error': 'invalid input'}), 400
    db = current_app.db
    if db.users.find_one({'email': email}):
        return jsonify({'error': 'could not create user'}), 400
    ph = current_app.ph
    password_hash = hash_password(ph, password)
    create_user(db, name, phone, email, password_hash, len(password))
    return jsonify({'status': 'ok'}), 201

@bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = (data.get('email') or '').strip().lower()
    password = data.get('password') or ''
    db = current_app.db
    user = db.users.find_one({'email': email})
    if not user:
        return jsonify({'error': 'invalid credentials'}), 401
    ph = current_app.ph
    if not verify_password(ph, user.get('password_hash'), password):
        return jsonify({'error': 'invalid credentials'}), 401
    db.users.update_one({'_id': user['_id']}, {'$set': {'last_login_at': datetime.utcnow()}})
    return jsonify({'status': 'ok'}), 200

@bp.route('/request-reset', methods=['POST'])
def request_reset():
    return jsonify({'error': 'password reset not supported in this build'}), 501

@bp.route('/reset-password', methods=['POST'])
def reset_password():
    return jsonify({'error': 'password reset not supported in this build'}), 501

# --- Google OAuth ---
@bp.route('/auth/google', methods=['GET'])
def auth_google():
    oauth = current_app.oauth
    redirect_uri = (
        os.getenv('GOOGLE_REDIRECT_URI') or url_for('auth.auth_google_callback', _external=True)
    )
    return oauth.google.authorize_redirect(redirect_uri)

@bp.route('/auth/google/callback', methods=['GET'])
def auth_google_callback():
    oauth = current_app.oauth
    db = current_app.db
    token = oauth.google.authorize_access_token()
    #parse user info
    userinfo = token.get('userinfo') or oauth.google.parse_id_token(token)
    if not userinfo:
        return jsonify({'error': 'google auth failed'}), 400
    email = (userinfo.get('email') or '').lower()
    name = userinfo.get('name') or ''
    if not email:
        return jsonify({'error': 'google auth missing email'}), 400
    user = db.users.find_one({'email': email})
    if not user:
        #create a user record with provider; satisfy validators
        #Use a non-empty phone to satisfy schema; prefer phone_number if available, else email
        phone_val = (userinfo.get('phone_number') or email or 'google-oauth')
        display_name = name or (userinfo.get('given_name') or 'Google User')
        create_user(db, display_name, phone_val, email, 'oauth_google', 128)
        user = db.users.find_one({'email': email})
    else:
    
        if not (user.get('phone') or '').strip():
            db.users.update_one({'_id': user['_id']}, {'$set': {'phone': email}})
    db.users.update_one({'_id': user['_id']}, {'$set': {'last_login_at': datetime.utcnow(), 'provider': 'google'}})
    # Redirect back to frontend
    frontend_url = os.getenv('FRONTEND_URL', 'http://localhost:8080')
    return redirect(frontend_url)
