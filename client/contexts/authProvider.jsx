import { useState, useEffect } from 'react'
import { api } from '../utils/api'
import { useCallback } from 'react'
import { AuthContext } from './authContext.js'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false
    api
      .me()
      .then((d) => !ignore && setUser(d.user))
      .catch(() => !ignore && setUser(null))
      .finally(() => !ignore && setLoading(false))
    return () => {
      ignore = true
    }
  }, [])

  const login = useCallback(async (email, password) => {
    const { user } = await api.login(email, password)
    setUser(user)
    return user
  }, [])

  const logout = useCallback(async () => {
    await api.logout()
    setUser(null)
  }, [])

  const register = useCallback(async (email, password, displayName) => {
    const { user } = await api.register(email, password, displayName)
    setUser(user)
    return user
  }, [])

  const value = { user, loading, login, logout, register }

  console.log(user)

  return <AuthContext value={value}>{children}</AuthContext>
}
