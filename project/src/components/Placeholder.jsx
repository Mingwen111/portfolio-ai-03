import './Placeholder.css'

export default function Placeholder({ aspect = '3/2', label = '图片占位' }) {
  return (
    <div className="placeholder" style={{ aspectRatio: aspect }}>
      <span className="placeholder-label">{label}</span>
    </div>
  )
}
