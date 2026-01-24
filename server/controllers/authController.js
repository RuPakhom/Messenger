import prisma from '../config/db.js'
import bcrypt from 'bcrypt'

import { signAuth } from '../utils/jwt.js'
import { authCookieName, authCookieOpts } from '../config/cookies.js'

const register = async (req, res) => {
  const { email, password, displayName } = req.body || {}
  if (!email || !password || !displayName) {
    return res.status(400).json({ error: 'email, password, displayName are required' })
  }
  const exists = await prisma.user.findUnique({
    where: { email },
  })

  if (exists) return res.json({ error: 'Email already in user' })

  const hash = await bcrypt.hash(password, 10)
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash: hash,
      displayName,
    },
    select: {
      id: true,
      email: true,
      displayName: true,
    },
  })

  const token = signAuth(user)
  res.cookie(authCookieName, token, authCookieOpts)
  return res.status(201).json({ user })
}

const login = async (req, res) => {
  const { email, password } = req.body || {}
  if (!email || !password) return res.status(400).json({ error: 'email and password are required' })

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(401).json({ error: 'Invalid credentials' })

  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })

  const payload = { id: user.id, email: user.email, displayName: user.displayName }
  res.cookie(authCookieName, signAuth(payload), authCookieOpts)
  return res.json({ user: payload })
}

const logout = (req, res) => {
  res.clearCookie(authCookieName, { ...authCookieOpts, maxAge: 0 })
  return res.json({ ok: true })
}

const me = async (req, res) => {
  const me = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: {
      id: true,
      email: true,
      displayName: true,
      additionalInfo: true,
      avatarUrl: true,
      lastSeenAt: true,
    },
  })
  return res.json(me)
}

const controller = { register, login, logout, me }

export default controller
