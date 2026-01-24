import { verifyAuth } from '../utils/jwt.js'
import { authCookieName } from '../config/cookies.js'

export default function requireAuth(req, res, next) {
  const token = req.cookies?.[authCookieName]
  if (!token) return res.status(401).json({ error: 'Unauthorized' })
  try {
    req.user = verifyAuth(token)
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}
