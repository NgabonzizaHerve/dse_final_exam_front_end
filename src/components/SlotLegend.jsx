export default function SlotLegend() {
  return (
    <div className="legend" aria-label="Legend">
      <span style={{ color: '#166534' }}>● Available</span>
      <span style={{ color: '#991B1B' }}>🚗 Occupied</span>
      <span style={{ color: '#2563EB' }}>✓ Selected</span>
    </div>
  )
}
