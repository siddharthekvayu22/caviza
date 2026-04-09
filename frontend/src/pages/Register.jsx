import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'

const Register = () => {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm]       = useState({ name: '', email: '', password: '', confirm: '' })
  const [showPw, setShowPw]   = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('Passwords do not match')
    if (form.password.length < 6) return setError('Password must be at least 6 characters')
    setLoading(true)
    try {
      await register(form.name, form.email, form.password)
      navigate('/')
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
          <p className="text-[10px] tracking-[0.4em] uppercase font-medium mb-3" style={{ color: 'var(--rose)' }}>✦ &nbsp; Join Caviza</p>
          <h1 className="text-5xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Create Account</h1>
        </div>

        <div className="p-10" style={{ backgroundColor: 'var(--blush)', border: '1px solid var(--rose)' }}>
          {error && (
            <p className="text-xs text-center mb-6 py-3 px-4" style={{ backgroundColor: 'rgba(192,57,43,0.1)', color: '#c0392b', border: '1px solid rgba(192,57,43,0.2)' }}>
              {error}
            </p>
          )}

          <form onSubmit={onSubmit} className="space-y-7">
            {[
              { label: 'Full Name',        name: 'name',     type: 'text',     placeholder: 'Priya Sharma' },
              { label: 'Email Address',    name: 'email',    type: 'email',    placeholder: 'you@email.com' },
            ].map(({ label, name, type, placeholder }) => (
              <div key={name}>
                <label className="text-[10px] tracking-[0.25em] uppercase font-semibold block mb-2">{label}</label>
                <input
                  type={type} name={name} value={form[name]} onChange={onChange} required
                  placeholder={placeholder}
                  className="w-full bg-transparent border-b py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground transition-colors"
                  style={{ borderColor: 'var(--rose)' }}
                />
              </div>
            ))}

            <div>
              <label className="text-[10px] tracking-[0.25em] uppercase font-semibold block mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'} name="password" value={form.password} onChange={onChange} required
                  placeholder="Min. 6 characters"
                  className="w-full bg-transparent border-b py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground transition-colors pr-10"
                  style={{ borderColor: 'var(--rose)' }}
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-0 top-3 opacity-40 hover:opacity-100">
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-[10px] tracking-[0.25em] uppercase font-semibold block mb-2">Confirm Password</label>
              <input
                type="password" name="confirm" value={form.confirm} onChange={onChange} required
                placeholder="Repeat password"
                className="w-full bg-transparent border-b py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground transition-colors"
                style={{ borderColor: 'var(--rose)' }}
              />
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-3 py-4 text-[11px] tracking-[0.28em] uppercase font-semibold transition-all duration-300 hover:gap-5 disabled:opacity-50"
              style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}
            >
              {loading ? 'Creating…' : <><ArrowRight className="h-3 w-3" /> Create Account</>}
            </button>
          </form>
        </div>

        <p className="text-center text-sm mt-6" style={{ color: 'var(--warm-gray)' }}>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold underline-draw" style={{ color: 'var(--charcoal)' }}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
