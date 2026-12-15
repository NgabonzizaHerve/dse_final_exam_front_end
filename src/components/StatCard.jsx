export default function StatCard({ label, value, tone = '' }) {
  return <div className={`card stat ${tone}`}><small>{label}</small><b>{value}</b></div>
}
