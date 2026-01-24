import { useContext } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { AuthContext } from '../contexts/authContext.js'

export default function RequireAuth() {
  const auth = useContext(AuthContext)
  const location = useLocation()

  if (auth.loading) return <div className="p-6">Loading...</div>

  if (!auth.user) return <Navigate to="/login" replace state={{ from: location }} />

  return <Outlet />
}
