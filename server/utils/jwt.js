import jwt from 'jsonwebtoken'
const { JWT_SECRET } = process.env
export const signAuth = (payload) => jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
export const verifyAuth = (token) => jwt.verify(token, JWT_SECRET)
