const quickLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'About', href: '#about' },
  { label: 'Location', href: '#location' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

const hours = [
  { days: 'Mon – Thu', times: '11AM – 9PM' },
  { days: 'Fri – Sat', times: '11AM – 11PM' },
  { days: 'Sunday', times: '12PM – 8PM' },
]

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.25 8.25 0 004.84 1.55V6.79a4.85 4.85 0 01-1.07-.1z"/>
    </svg>
  )
}

export default function Footer() {
  const handleLink = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-coal border-t-4 border-fire">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 font-display text-2xl text-fire mb-4">
              <span>🔥</span> FLAMIN FEATHERS
            </div>
            <p className="font-body text-smoke text-sm leading-relaxed mb-6">
              Hot Chicken. Real Heat. No Compromise.<br />
              247 Morris Ave, Union, NJ 07083
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="text-smoke hover:text-cream transition-colors p-2 border border-ash hover:border-ember"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="TikTok"
                className="text-smoke hover:text-cream transition-colors p-2 border border-ash hover:border-ember"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-accent font-semibold text-cream text-xs tracking-widest uppercase mb-5 pb-2 border-b border-ash">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleLink(link.href)}
                    className="font-accent text-sm text-smoke hover:text-fire transition-colors tracking-wider"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-accent font-semibold text-cream text-xs tracking-widest uppercase mb-5 pb-2 border-b border-ash">
              Hours
            </h4>
            <div className="space-y-2">
              {hours.map((h) => (
                <div key={h.days} className="flex justify-between">
                  <span className="font-accent text-sm text-smoke">{h.days}</span>
                  <span className="font-body text-cream text-sm">{h.times}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-ash">
              <a
                href="tel:+19085550174"
                className="font-accent font-semibold text-fire text-sm hover:text-ember transition-colors"
              >
                📞 (908) 555-0174
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-ash flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-smoke text-xs">
            © 2026 Flamin Feathers. All rights reserved. Union, NJ.
          </p>
          <p className="font-body text-smoke text-xs">
            Made with 🔥 in Union, NJ
          </p>
        </div>
      </div>
    </footer>
  )
}
