import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Field from '../components/Field'
import { USERS } from '../data/mock'
import { isEmailOrPhone } from '../utils/validate'

export default function Login() {
  const { login } = useApp()
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (!id.trim()) x.id = 'This field is required.'
    else if (!isEmailOrPhone(id)) x.id = 'Enter a valid email or phone number.'
    if (!pw) x.pw = 'This field is required.'
    else if (pw.length < 6) x.pw = 'Password must be at least 6 characters.'
    if (!x.id && !x.pw && !login(id, pw)) x.form = 'Incorrect email or password. Try again.'
    setErr(x)
  }

  return (
    <div className="login">
      <div className="brand"><span className="logo">P</span>ParkFlow</div>
      <h1>Welcome back</h1>
      <p className="muted" style={{ marginBottom: 16 }}>Sign in to manage your lot</p>
      <form onSubmit={submit} noValidate className="card">
        {err.form && <div className="banner" role="alert">{err.form}</div>}
        <Field id="id" label="Email or phone number" error={err.id}>
          <input id="id" value={id} onChange={(e) => setId(e.target.value)} placeholder="eric@citylot.rw or +250 78X XXX XXX" autoComplete="username" />
        </Field>
        <Field id="pw" label="Password" error={err.pw}>
          <div className="pw">
            <input id="pw" type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
            <button type="button" onClick={() => setShow(!show)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button>
          </div>
        </Field>
        <button className="btn" style={{ width: '100%', minHeight: 52 }}>Log in</button>
      </form>
      <div className="card" style={{ marginTop: 16 }}>
        <small>Demo accounts (password Park@123). Tap to fill:</small>
        <div className="row" style={{ marginTop: 8 }}>
          {USERS.map((u) => (
            <button key={u.role} type="button" className="chip" onClick={() => { setId(u.email); setPw(u.password); setErr({}) }}>{u.role}</button>
          ))}
        </div>
      </div>
      <p className="muted" style={{ textAlign: 'center', marginTop: 16 }}>Need help? Contact your manager</p>
    </div>
  )
}
