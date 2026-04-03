import { useState, useRef, useEffect } from 'react'

const ORDER_TYPES = [
  'Pickup Order',
  'Catering Inquiry',
  'General Question',
  'Leave a Review',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', orderType: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')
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

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Something went wrong. Please try again.')
        setStatus('error')
      } else {
        setStatus('success')
      }
    } catch {
      setErrorMsg('Network error. Please try again.')
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-ash border border-ash text-cream font-body text-sm px-4 py-3 focus:outline-none focus:border-fire placeholder-smoke transition-colors'

  return (
    <section id="contact" ref={sectionRef} className="bg-charcoal py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal text-center mb-14">
          <p className="font-accent text-ember text-sm tracking-[0.3em] uppercase mb-3">
            Get in Touch
          </p>
          <h2 className="font-display text-6xl md:text-7xl text-cream">CONTACT US</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Info column */}
          <div className="reveal space-y-8">
            <div>
              <h3 className="font-display text-3xl text-cream mb-3">READY TO ORDER?</h3>
              <p className="font-body text-smoke leading-relaxed">
                Call us directly or use the form to place a pickup order, inquire about catering, or just say what's up. We respond to all messages within 24 hours.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 py-4 border-b border-ash">
                <span className="text-2xl">📞</span>
                <div>
                  <p className="font-accent text-xs text-smoke tracking-widest uppercase mb-1">Phone</p>
                  <a href="tel:+19085550174" className="font-accent font-medium text-cream hover:text-fire transition-colors">
                    (908) 555-0174
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 py-4 border-b border-ash">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="font-accent text-xs text-smoke tracking-widest uppercase mb-1">Email</p>
                  <a href="mailto:hello@flaminfeathers.com" className="font-accent font-medium text-cream hover:text-fire transition-colors">
                    hello@flaminfeathers.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 py-4 border-b border-ash">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-accent text-xs text-smoke tracking-widest uppercase mb-1">Address</p>
                  <p className="font-accent font-medium text-cream">247 Morris Ave, Union, NJ 07083</p>
                </div>
              </div>
              <div className="flex items-center gap-4 py-4">
                <span className="text-2xl">🕐</span>
                <div>
                  <p className="font-accent text-xs text-smoke tracking-widest uppercase mb-1">Hours Today</p>
                  <p className="font-accent font-medium text-cream">Mon–Thu: 11AM–9PM · Fri–Sat: 11AM–11PM · Sun: 12PM–8PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="reveal">
            {status === 'success' ? (
              <div className="bg-coal border border-fire p-10 text-center">
                <span className="text-5xl mb-4 block">🔥</span>
                <h3 className="font-display text-3xl text-fire mb-3">WE GOT YOU.</h3>
                <p className="font-body text-smoke leading-relaxed">
                  Thanks for reaching out. We'll be in touch within 24 hours.
                </p>
                <button
                  onClick={() => { setStatus('idle'); setForm({ name: '', email: '', phone: '', orderType: '', message: '' }) }}
                  className="mt-8 font-accent text-sm tracking-widest uppercase border border-ash text-smoke px-6 py-3 hover:border-ember hover:text-cream transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-accent text-xs text-smoke tracking-widest uppercase mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block font-accent text-xs text-smoke tracking-widest uppercase mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-accent text-xs text-smoke tracking-widest uppercase mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="(908) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block font-accent text-xs text-smoke tracking-widest uppercase mb-2">
                      Reason
                    </label>
                    <select
                      name="orderType"
                      value={form.orderType}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none cursor-pointer`}
                    >
                      <option value="" disabled>Select one</option>
                      {ORDER_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-accent text-xs text-smoke tracking-widest uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                    placeholder="Tell us what you need..."
                  />
                </div>

                {status === 'error' && (
                  <p className="font-body text-fire text-sm">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full font-accent font-semibold text-sm tracking-widest uppercase bg-fire text-cream py-4 hover:bg-red-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
