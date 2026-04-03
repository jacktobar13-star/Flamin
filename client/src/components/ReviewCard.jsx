function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`text-base ${n <= rating ? 'text-gold' : 'text-ash'}`}>
          ★
        </span>
      ))}
    </div>
  )
}

export default function ReviewCard({ review }) {
  return (
    <div
      className="bg-charcoal p-6 border-l-4 flex flex-col gap-4"
      style={{ borderLeftColor: '#F39C12' }}
    >
      {/* Top row: avatar + name */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 flex items-center justify-center font-accent font-semibold text-sm text-cream shrink-0"
          style={{ backgroundColor: review.avatarColor }}
        >
          {review.avatarInitials}
        </div>
        <div>
          <p className="font-accent font-semibold text-cream text-sm">{review.name}</p>
          <p className="font-body text-smoke text-xs">{review.location}</p>
        </div>
        <div className="ml-auto text-right">
          <Stars rating={review.rating} />
          <p className="font-body text-smoke text-xs mt-0.5">{review.date}</p>
        </div>
      </div>

      {/* Heat ordered chip */}
      {review.heatOrdered && (
        <span className="self-start font-accent text-[11px] tracking-wider uppercase px-2.5 py-1 text-ember border border-ash">
          Ordered: {review.heatOrdered}
        </span>
      )}

      {/* Review text */}
      <p className="font-body text-smoke text-sm leading-relaxed italic flex-1">
        "{review.text}"
      </p>
    </div>
  )
}
