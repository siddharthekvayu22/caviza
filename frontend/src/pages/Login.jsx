import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'

const Login = () => {
  const { login } = useAuth()
  const navigate   = useNavigate()
  const [form, setForm]       = useState({ email: '', password: '' })
  const [showPw, setShowPw]   = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      navigate(user.role === 'admin' ? '/admin' : '/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-28 flex items-center justify-center px-6" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <p className="text-[10px] tracking-[0.4em] uppercase font-medium mb-3" style={{ color: 'var(--rose)' }}>✦ &nbsp; Welcome Back</p>
          <h1 className="text-5xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Sign In</h1>
        </div>

        <div className="p-10" style={{ backgroundColor: 'var(--blush)', border: '1px solid var(--rose)' }}>
          {error && (
            <p className="text-xs text-center mb-6 py-3 px-4" style={{ backgroundColor: 'rgba(192,57,43,0.1)', color: '#c0392b', border: '1px solid rgba(192,57,43,0.2)' }}>
              {error}
            </p>
          )}

          <form onSubmit={onSubmit} className="space-y-7">
            <div>
              <label className="text-[10px] tracking-[0.25em] uppercase font-semibold block mb-2">Email</label>
              <input
                type="email" name="email" value={form.email} onChange={onChange} required
                placeholder="you@email.com"
                className="w-full bg-transparent border-b py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground transition-colors"
                style={{ borderColor: 'var(--rose)' }}
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.25em] uppercase font-semibold block mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'} name="password" value={form.password} onChange={onChange} required
                  placeholder="••••••••"
                  className="w-full bg-transparent border-b py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground transition-colors pr-10"
                  style={{ borderColor: 'var(--rose)' }}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-0 top-3 opacity-40 hover:opacity-100">
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-4 text-[11px] tracking-[0.28em] uppercase font-semibold transition-all duration-300 hover:gap-5 disabled:opacity-50"
              style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}
            >
              {loading ? 'Signing in…' : <><ArrowRight className="h-3 w-3" /> Sign In</>}
            </button>
          </form>
        </div>

        <p className="text-center text-sm mt-6" style={{ color: 'var(--warm-gray)' }}>
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold underline-draw" style={{ color: 'var(--charcoal)' }}>Create one</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
