import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Field from '../components/Field'
import { USERS } from '../data/mock'
import { isEmailOrPhone } from '../utils/validate'

export default function Login() {
  const { login } = useApp()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = {}

    if (!identifier.trim()) found.identifier = 'This field is required.'
    else if (!isEmailOrPhone(identifier)) found.identifier = 'Enter a valid email or phone number.'

    if (!password) found.password = 'This field is required.'
    else if (password.length < 6) found.password = 'Password must be at least 6 characters.'

    if (!found.identifier && !found.password && !login(identifier, password)) {
      found.form = 'Incorrect email or password. Try again.'
    }
    setErrors(found)
  }

  const fillDemo = (user) => {
    setIdentifier(user.email)
    setPassword(user.password)
    setErrors({})
  }

  return (
    <div className="login">
      <div className="brand"><span className="logo">P</span>ParkFlow</div>
      <h1>Welcome back</h1>
      <p className="muted" style={{ marginBottom: 16 }}>Sign in to manage your lot</p>

      <form onSubmit={handleSubmit} noValidate className="card">
        {errors.form && <div className="banner" role="alert">{errors.form}</div>}
        <Field id="identifier" label="Email or phone number" error={errors.identifier}>
          <input
            id="identifier"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="eric@citylot.rw or +250 78X XXX XXX"
            autoComplete="username"
          />
        </Field>
        <Field id="password" label="Password" error={errors.password}>
          <div className="pw">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-pressed={showPassword}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </Field>
        <button className="btn" style={{ width: '100%', minHeight: 52 }}>Log in</button>
      </form>

      <div className="card" style={{ marginTop: 16 }}>
        <small>Demo accounts (password Park@123). Tap to fill:</small>
        <div className="row" style={{ marginTop: 8 }}>
          {USERS.map((user) => (
            <button key={user.role} type="button" className="chip" onClick={() => fillDemo(user)}>{user.role}</button>
          ))}
        </div>
      </div>
      <p className="muted" style={{ textAlign: 'center', marginTop: 16 }}>Need help? Contact your manager</p>
    </div>
  )
}
