const heatDots = [
  { label: 'No Heat', color: '#6B6B6B' },
  { label: 'Mild', color: '#F39C12' },
  { label: 'Medium', color: '#E67E22' },
  { label: 'Hot', color: '#E74C3C' },
  { label: 'Extra Hot', color: '#C0392B' },
  { label: 'Inferno', color: '#7B241C' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?fit=crop&w=1920&q=80)',
        }}
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(26,26,26,0.88) 80%, rgba(26,26,26,1) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24 pb-32">
        {/* Eyebrow */}
        <p
          className="font-accent text-ember text-sm md:text-base tracking-[0.3em] uppercase mb-4"
        >
          Union, New Jersey
        </p>

        {/* Main title */}
        <h1
          className="font-display text-[4.5rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem] leading-none text-cream mb-4"
          style={{ textShadow: '4px 4px 0px rgba(192,57,43,0.6), 0 0 60px rgba(192,57,43,0.3)' }}
        >
          FLAMIN
          <br />
          <span className="text-fire">FEATHERS</span>
        </h1>

        {/* Tagline */}
        <p className="font-accent text-smoke text-lg md:text-xl tracking-widest uppercase mb-10">
          Hot Chicken. Real Heat. No Compromise.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="font-accent font-semibold text-base tracking-widest uppercase bg-fire text-cream px-10 py-4 hover:bg-red-700 transition-colors w-full sm:w-auto text-center"
          >
            Order Now
          </a>
          <a
            href="#menu"
            onClick={(e) => { e.preventDefault(); document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="font-accent font-semibold text-base tracking-widest uppercase border-2 border-cream text-cream px-10 py-4 hover:bg-cream hover:text-coal transition-colors w-full sm:w-auto text-center"
          >
            See the Menu
          </a>
        </div>

        {/* Heat level teaser */}
        <div className="flex items-center justify-center gap-1 sm:gap-2 flex-wrap">
          {heatDots.map((dot, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div
                className="w-3 h-3 sm:w-4 sm:h-4"
                style={{ backgroundColor: dot.color }}
              />
              <span className="font-accent text-[9px] sm:text-[10px] text-smoke tracking-wider uppercase hidden sm:block">
                {dot.label}
              </span>
            </div>
          ))}
          <span className="font-accent text-xs text-smoke tracking-wider ml-2 uppercase">
            — 6 Heat Levels
          </span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-accent text-[10px] text-smoke tracking-widest uppercase">Scroll</span>
        <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 0v16M1 9l7 7 7-7" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  )
}
