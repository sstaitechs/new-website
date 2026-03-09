require('dotenv').config()
const fs = require('fs')
const path = require('path')
const express = require('express')
const mongoose = require('mongoose')
const session = require('express-session')
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')

const app = express()
app.use(cookieParser())
app.use(session({ secret: process.env.SESSION_SECRET || 'sess', resave: false, saveUninitialized: false }))

//passport strategy
let passport = null
const passportPath = path.join(__dirname, 'auth', 'google.js')
if (fs.existsSync(passportPath)) {
  try {
    passport = require(passportPath)
    app.use(passport.initialize())
    app.use(passport.session())
    console.log('passport loaded from ./auth/google')
  } catch (e) {
    console.error('Failed to require ./auth/google:', e && e.message)
    passport = null
  }
} else {
  console.log('No auth/google.js file found; passport routes will be skipped')
}

app.get('/', (req, res) => res.send('google-oauth-service root'))
app.get('/health', (req, res) => res.json({ ok: true, now: new Date().toISOString(), port: process.env.PORT || 5000 }))

if (passport) {
  app.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email', 'openid'] }))
  app.get('/auth/google/callback',
    passport.authenticate('google', { failureRedirect: '/auth/failure' }),
    (req, res) => {
      try {
        //12h expiry 
        const jwtExpires = process.env.JWT_EXPIRES || '12h'
        const token = jwt.sign({ id: req.user.id, email: req.user.email }, process.env.JWT_SECRET || 'dev_jwt_secret', { expiresIn: jwtExpires })
        if (process.env.USE_HTTPONLY_COOKIE === 'true') {
          const cookieName = process.env.COOKIE_NAME || 'ai_crm_token'
          //JWT expiry 12 hours
          const cookieMaxAgeMs = Number(process.env.COOKIE_MAX_AGE_MS || (12 * 60 * 60 * 1000))
          res.cookie(cookieName, token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: cookieMaxAgeMs })
          return res.redirect((process.env.CLIENT_HOME_URL || '') + '/auth/success')
        }
        const redirect = `${process.env.CLIENT_HOME_URL || 'http://localhost:3000'}/auth/success?token=${token}`
        return res.redirect(redirect)
      } catch (e) {
        console.error('Error creating token or redirecting:', e && e.message)
        return res.status(500).send('internal error')
      }
    })
  app.get('/auth/failure', (req, res) => res.status(401).json({ ok: false }))
} else {
  console.log('Passport not configured; /auth/google routes are disabled')
}

const authMiddleware = (req, res, next) => {
  const headerToken = req.headers.authorization && req.headers.authorization.split(' ')[1]
  const cookieToken = req.cookies[process.env.COOKIE_NAME || 'ai_crm_token']
  const token = headerToken || cookieToken
  if (!token) return res.status(401).json({ ok: false, reason: 'no token' })
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || 'dev_jwt_secret')
    return next()
  } catch (e) {
    console.error('Token verify error:', e && e.message)
    return res.status(401).json({ ok: false, reason: 'invalid token' })
  }
}

app.get('/api/me', authMiddleware, (req, res) => res.json({ ok: true, user: req.user }))

const start = async () => {
  const PORT = process.env.PORT || 5000
  const uri = process.env.MONGO_URI
  if (uri) {
    try {
      await mongoose.connect(uri, { autoIndex: false })
      console.log('Connected to MongoDB')
    } catch (e) {
      console.error('Failed to connect to MongoDB:', e && e.message)
    }
  } else {
    console.log('MONGO_URI not set; skipping DB connection')
  }

  app.listen(PORT, () => {
    console.log(`OAuth service listening on port ${PORT}`)
    console.log('ENV summary:', {
      PORT: PORT,
      MONGO_URI_set: !!uri,
      GOOGLE_CLIENT_ID_set: !!process.env.GOOGLE_CLIENT_ID,
      GOOGLE_CALLBACK_URL: process.env.GOOGLE_CALLBACK_URL || '(not set)',
      CLIENT_HOME_URL: process.env.CLIENT_HOME_URL || '(not set)'
    })
  })
}

start().catch(e => console.error('startup error', e && e.message))
