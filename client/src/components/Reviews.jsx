import { useState, useEffect, useRef } from 'react'
import ReviewCard from './ReviewCard'

export default function Reviews() {
  const [reviews, setReviews] = useState([])
  const [showAll, setShowAll] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    fetch('/api/reviews')
      .then((r) => r.json())
      .then(setReviews)
      .catch(() => {})
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    )
    const el = sectionRef.current
    if (el) el.querySelectorAll('.reveal').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [reviews])

  const displayed = showAll ? reviews : reviews.slice(0, 6)
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0'

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      style={{ backgroundColor: '#1A1A1A' }}
    >
      {/* Subtle bg image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?fit=crop&w=1920&q=80)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal text-center mb-6">
          <p className="font-accent text-ember text-sm tracking-[0.3em] uppercase mb-3">
            Real People, Real Heat
          </p>
          <h2 className="font-display text-6xl md:text-7xl text-cream mb-5">
            WHAT PEOPLE<br className="hidden sm:block" /> ARE SAYING
          </h2>

          {/* Aggregate rating */}
          <div className="inline-flex items-center gap-3 bg-charcoal px-6 py-3 border border-ash">
            <span className="font-display text-4xl text-gold">{avgRating}</span>
            <div className="text-left">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map((n) => (
                  <span key={n} className="text-gold text-lg">★</span>
                ))}
              </div>
              <p className="font-accent text-smoke text-xs tracking-wider uppercase">
                {reviews.length} Reviews
              </p>
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        {reviews.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
              {displayed.map((review) => (
                <div key={review.id} className="reveal">
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>

            {/* Show more */}
            {reviews.length > 6 && (
              <div className="text-center mt-10">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="font-accent text-sm tracking-widest uppercase border border-ash text-smoke px-8 py-3 hover:border-ember hover:text-cream transition-colors"
                >
                  {showAll ? 'Show Less' : `Show All ${reviews.length} Reviews`}
                </button>
              </div>
            )}
          </>
        )}

        {/* Leave a review CTA */}
        <div className="reveal text-center mt-14 pt-10 border-t border-ash">
          <p className="font-body text-smoke text-sm mb-4">
            Been to Flamin Feathers? We'd love to hear from you.
          </p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="inline-block font-accent text-sm tracking-widest uppercase border border-fire text-fire px-8 py-3 hover:bg-fire hover:text-cream transition-colors"
          >
            Leave a Review
          </a>
        </div>
      </div>
    </section>
  )
}
