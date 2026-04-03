import HeatBadge from './HeatBadge'

const heatBorderColors = [
  '#6B6B6B',
  '#F39C12',
  '#E67E22',
  '#E74C3C',
  '#C0392B',
  '#7B241C',
]

export default function MenuItem({ item }) {
  const borderColor = heatBorderColors[item.heat] || heatBorderColors[0]
  const imageUrl = `https://images.unsplash.com/${item.image}?fit=crop&w=600&q=80`

  return (
    <div
      className="bg-charcoal overflow-hidden hover:scale-[1.02] transition-transform duration-300 group"
      style={{ borderLeft: `4px solid ${borderColor}` }}
    >
      {/* Image */}
      <div className="aspect-video overflow-hidden">
        <img
          src={imageUrl}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = `https://images.unsplash.com/photo-1562967916-eb82221dfb92?fit=crop&w=600&q=80`
          }}
        />
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-accent font-semibold text-lg text-cream leading-tight">
            {item.name}
          </h3>
          <span className="font-accent font-semibold text-ember text-lg shrink-0">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="font-body text-smoke text-sm leading-relaxed mb-4">
          {item.description}
        </p>
        <HeatBadge heat={item.heat} heatLabel={item.heatLabel} />
      </div>
    </div>
  )
}
