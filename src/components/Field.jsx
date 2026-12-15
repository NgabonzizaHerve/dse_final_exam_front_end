export default function Field({ id, label, error, children }) {
  return (
    <div className={'field' + (error ? ' err' : '')}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="msg" role="alert">⚠ {error}</p>}
    </div>
  )
}
