import { useState, useEffect, useContext } from 'react'
import { AuthContext } from '../contexts/authContext.js'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const auth = useContext(AuthContext)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    if (!auth.loading && auth.user) console.log(auth.user)
  }, [auth])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const data = await auth.login(email.trim(), password)
      navigate('/chat')
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(msg)
      console.log(err)
    } finally {
      setSubmitting(false)
    }
  }
  if (auth.loading) return <div className="p-6">Loading...</div>

  return (
    <div className="min-h-screen grid place-items-center bg-[#f6f7fb]">
      <form onSubmit={onSubmit} className="w-[360px] p-6 bg-white rounded-xl shadow-lg">
        <h1 className="mb-4 text-[22px] font-semibold">Login</h1>

        <label htmlFor="email" className="block text-sm mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-2.5 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label htmlFor="email" className="block text-sm mb-1">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {error && <div className="text-sm text-red-600 mt-2">{error}</div>}

        <button
          type="submit"
          disabled={submitting}
          className={`w-full mt-4 p-2.5 rounded-lg border transition-colors ${
            submitting
              ? 'bg-blue-300 border-blue-300 cursor-not-allowed'
              : 'bg-blue-600 border-blue-600 hover:bg-blue-700 cursor-pointer'
          } text-white`}
        >
          {submitting ? 'Wait...' : 'Login'}
        </button>
      </form>
    </div>
  )
}
