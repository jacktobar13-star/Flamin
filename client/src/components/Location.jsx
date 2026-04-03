import { useEffect, useRef } from 'react'

const hours = [
  { days: 'Mon – Thu', times: '11:00 AM – 9:00 PM', highlight: false },
  { days: 'Friday', times: '11:00 AM – 11:00 PM', highlight: true },
  { days: 'Saturday', times: '11:00 AM – 11:00 PM', highlight: true },
  { days: 'Sunday', times: '12:00 PM – 8:00 PM', highlight: false },
]

function IconPin() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-fire shrink-0 mt-0.5">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

function IconPhone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-fire shrink-0">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  )
}

function IconMail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-fire shrink-0">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
    </svg>
  )
}

export default function Location() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    )
    const el = sectionRef.current
    if (el) el.querySelectorAll('.reveal').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="location" ref={sectionRef} className="bg-charcoal py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal text-center mb-14">
          <p className="font-accent text-ember text-sm tracking-[0.3em] uppercase mb-3">
            Come Find Us
          </p>
          <h2 className="font-display text-6xl md:text-7xl text-cream">LOCATION</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Info column */}
          <div className="reveal space-y-8">
            {/* Address */}
            <div>
              <h3 className="font-accent font-semibold text-cream tracking-widest uppercase text-sm mb-4 pb-2 border-b border-ash">
                Address
              </h3>
              <div className="flex items-start gap-3">
                <IconPin />
                <div>
                  <p className="font-body text-cream">247 Morris Ave</p>
                  <p className="font-body text-cream">Union, NJ 07083</p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-accent font-semibold text-cream tracking-widest uppercase text-sm mb-4 pb-2 border-b border-ash">
                Contact
              </h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <IconPhone />
                  <a href="tel:+19085550174" className="font-body text-smoke hover:text-cream transition-colors">
                    (908) 555-0174
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <IconMail />
                  <a href="mailto:hello@flaminfeathers.com" className="font-body text-smoke hover:text-cream transition-colors">
                    hello@flaminfeathers.com
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <h3 className="font-accent font-semibold text-cream tracking-widest uppercase text-sm mb-4 pb-2 border-b border-ash">
                Hours
              </h3>
              <div className="space-y-2">
                {hours.map((h) => (
                  <div
                    key={h.days}
                    className={`flex justify-between items-center py-2 px-3 ${
                      h.highlight ? 'bg-ash' : ''
                    }`}
                  >
                    <span className={`font-accent text-sm tracking-wider ${h.highlight ? 'text-ember' : 'text-smoke'}`}>
                      {h.days}
                    </span>
                    <span className="font-body text-cream text-sm">{h.times}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Directions CTA */}
            <a
              href="https://maps.google.com/?q=247+Morris+Ave+Union+NJ+07083"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-accent font-semibold text-sm tracking-widest uppercase bg-fire text-cream px-8 py-3.5 hover:bg-red-700 transition-colors"
            >
              Get Directions →
            </a>
          </div>

          {/* Map */}
          <div className="reveal">
            <iframe
              className="map-frame w-full border-0"
              style={{ height: '420px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=247+Morris+Ave+Union+NJ+07083&output=embed"
              title="Flamin Feathers location map"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
