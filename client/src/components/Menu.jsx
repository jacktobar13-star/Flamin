import { useState, useEffect, useRef } from 'react'
import MenuItem from './MenuItem'

const FILTERS = ['All', 'Tenders', 'Sandwiches', 'Sides']

export default function Menu() {
  const [items, setItems] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const sectionRef = useRef(null)

  useEffect(() => {
    fetch('/api/menu')
      .then((r) => r.json())
      .then((data) => { setItems(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const filtered = filter === 'All'
    ? items
    : items.filter((i) => i.category === filter.toLowerCase())

  return (
    <section id="menu" className="bg-charcoal py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={sectionRef} className="reveal text-center mb-14">
          <p className="font-accent text-ember text-sm tracking-[0.3em] uppercase mb-3">
            Hot Chicken Done Right
          </p>
          <h2 className="font-display text-6xl md:text-7xl text-cream">THE MENU</h2>
        </div>

        {/* Filter tabs */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`font-accent text-sm tracking-widest uppercase px-6 py-2.5 border transition-colors ${
                filter === f
                  ? 'bg-fire border-fire text-cream'
                  : 'border-ash text-smoke hover:border-ember hover:text-cream'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-20 text-smoke font-accent tracking-widest uppercase text-sm">
            Loading menu...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <MenuItem key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="font-body text-smoke text-sm mb-6">
            All tenders & sandwiches served with your choice of two dipping sauces.
          </p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="inline-block font-accent font-semibold text-sm tracking-widest uppercase bg-fire text-cream px-10 py-4 hover:bg-red-700 transition-colors"
          >
            Place an Order
          </a>
        </div>
      </div>
    </section>
  )
}
