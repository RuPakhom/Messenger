import { useState, useContext } from 'react'
import { AuthContext } from '../contexts/authContext.js'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const auth = useContext(AuthContext)
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    setSubmitting(true)
    try {
      await auth.register(email.trim(), password, displayName.trim())
      navigate('/chat')
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(msg)
      console.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-[#f6f7fb]">
      <form onSubmit={onSubmit} className="w-[360px] p-6 bg-white rounded-xl shadow-lg">
        <h1 className="mb-4 text-[22px] font-semibold">Register</h1>

        <label htmlFor="displayName" className="block text-sm mb-1">
          Display Name
        </label>
        <input
          id="displayName"
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
          className="w-full p-2.5 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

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

        <label htmlFor="password" className="block text-sm mb-1">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-2.5 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label htmlFor="confirmPassword" className="block text-sm mb-1">
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          className="w-full p-2.5 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {error && <div className="text-sm text-red-600 mt-2">{error}</div>}

        <button
          type="submit"
          disabled={submitting}
          className={`w-full mt-4 p-2.5 rounded-lg border transition-colors ${
            submitting
              ? 'bg-blue-300 border-blue-300 cursor-not-allowed'
              : 'bg-green-600 border-green-600 hover:bg-green-700 cursor-pointer'
          } text-white`}
        >
          {submitting ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  )
}
