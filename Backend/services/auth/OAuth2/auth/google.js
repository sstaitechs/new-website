const passport = require('passport')
const GoogleStrategy = require('passport-google-oauth20').Strategy
const User = (() => {
  try {
    return require('../models/User')
  } catch (e) {
    //fallback minimal in-memory user store if models/User.js missing
    const users = []
    return {
      findOne: async (query) => users.find(u => (query.googleId && u.googleId === query.googleId) || (query.email && u.email === query.email)) || null,
      create: async (obj) => { const id = String(users.length + 1); const u = { id, ...obj }; users.push(u); return u }
    }
  }
})()

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID || 'fake-client-id',
  clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'fake-secret',
  callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5001/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails && profile.emails[0] && profile.emails[0].value
    let existing = await User.findOne({ googleId: profile.id })
    if (!existing && email) existing = await User.findOne({ email })
    if (existing) {
      existing.googleId = profile.id
      existing.provider = 'google'
      existing.name = profile.displayName
      existing.avatar = profile.photos && profile.photos[0] && profile.photos[0].value
      return done(null, existing)
    }
    const user = await User.create({
      googleId: profile.id,
      email,
      name: profile.displayName,
      avatar: profile.photos && profile.photos[0] && profile.photos[0].value,
      provider: 'google'
    })
    return done(null, user)
  } catch (e) {
    return done(e)
  }
}))

passport.serializeUser((user, done) => done(null, user.id))
passport.deserializeUser(async (id, done) => {
  try {
    const u = await User.findOne({ id }) || null
    done(null, u)
  } catch (e) {
    done(e)
  }
})

module.exports = passport
