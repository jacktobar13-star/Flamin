import { useEffect, useRef } from 'react'

const stats = [
  { value: '2021', label: 'Founded' },
  { value: '5', label: 'Heat Levels' },
  { value: '247', label: 'Morris Ave' },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    )
    const el = sectionRef.current
    if (el) {
      el.querySelectorAll('.reveal').forEach((node) => observer.observe(node))
    }
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="bg-coal py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="reveal order-2 lg:order-1 relative">
            <div
              className="absolute inset-0 border-4 border-fire translate-x-4 translate-y-4"
              aria-hidden="true"
            />
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?fit=crop&w=900&q=80"
              alt="Kitchen at Flamin Feathers"
              className="relative z-10 w-full object-cover"
              style={{ aspectRatio: '4/3' }}
              loading="lazy"
            />
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <p className="reveal font-accent text-ember text-sm tracking-[0.3em] uppercase mb-4">
              Our Story
            </p>
            <h2 className="reveal font-display text-5xl md:text-6xl lg:text-7xl text-cream mb-8">
              BORN IN<br />THE HEAT
            </h2>
            <div className="space-y-5">
              <p className="reveal font-body text-smoke leading-relaxed">
                Flamin Feathers started in a home kitchen in Union, NJ in 2021. Two cousins, one cast iron skillet, and a years-long obsession with getting Nashville hot chicken exactly right. No shortcuts. No compromises. Just chicken fried the way it was meant to be.
              </p>
              <p className="reveal font-body text-smoke leading-relaxed">
                Every piece of chicken we serve is brined overnight in buttermilk, hand-dredged in our spice blend, and fried to order. We don't hold. We don't batch. We make it fresh every single time — because that's the only way it actually works.
              </p>
              <p className="reveal font-body text-smoke leading-relaxed">
                We opened our doors on Morris Ave in 2023 and the line hasn't stopped. Union raised us. This food is for Union.
              </p>
            </div>

            {/* Stats */}
            <div className="reveal grid grid-cols-3 gap-4 mt-10 pt-10 border-t border-ash">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-display text-4xl text-fire mb-1">{s.value}</p>
                  <p className="font-accent text-xs text-smoke tracking-widest uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
