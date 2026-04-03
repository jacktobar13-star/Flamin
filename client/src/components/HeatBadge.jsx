const heatConfig = [
  { color: '#6B6B6B', bg: 'rgba(107,107,107,0.15)', icon: '', label: 'No Heat' },
  { color: '#F39C12', bg: 'rgba(243,156,18,0.15)', icon: '🌶️', label: 'Mild' },
  { color: '#E67E22', bg: 'rgba(230,126,34,0.15)', icon: '🌶️🌶️', label: 'Medium' },
  { color: '#E74C3C', bg: 'rgba(231,76,60,0.15)', icon: '🌶️🌶️🌶️', label: 'Hot' },
  { color: '#C0392B', bg: 'rgba(192,57,43,0.15)', icon: '🌶️🌶️🌶️🌶️', label: 'Extra Hot' },
  { color: '#7B241C', bg: 'rgba(123,36,28,0.25)', icon: '🔥🔥🔥', label: 'Inferno' },
]

export default function HeatBadge({ heat, heatLabel }) {
  const config = heatConfig[heat] || heatConfig[0]
  const isInferno = heat === 5

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-accent font-medium tracking-wider uppercase ${isInferno ? 'heat-inferno' : ''}`}
      style={{
        color: config.color,
        background: config.bg,
        border: `1px solid ${config.color}40`,
      }}
    >
      {config.icon && <span className="text-xs">{config.icon}</span>}
      {heatLabel}
    </span>
  )
}
