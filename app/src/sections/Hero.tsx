import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { heroConfig } from '../config';

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!start || hasRun.current) return;
    hasRun.current = true;

    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

export function Hero({ isReady }: { isReady: boolean }) {
  // Null check: if config is empty, render nothing
  if (!heroConfig.mainTitle) return null;

  const [phase, setPhase] = useState(0);
  // phase 0: hidden, 1: bg visible, 2: badge, 3: title, 4: cta, 5: stats counting

  // Build count-up hooks from stats config
  const stat0 = heroConfig.stats[0];
  const stat1 = heroConfig.stats[1];
  const stat2 = heroConfig.stats[2];
  const count0 = useCountUp(stat0?.value ?? 0, 2000, phase >= 5);
  const count1 = useCountUp(stat1?.value ?? 0, 2200, phase >= 5);
  const count2 = useCountUp(stat2?.value ?? 0, 1800, phase >= 5);
  const counts = [count0, count1, count2];

  useEffect(() => {
    if (!isReady) return;
    // Stagger: bg -> badge -> title -> cta -> stats
    const t1 = setTimeout(() => setPhase(1), 100);   // bg reveal
    const t2 = setTimeout(() => setPhase(2), 500);   // badge
    const t3 = setTimeout(() => setPhase(3), 900);   // title
    const t4 = setTimeout(() => setPhase(4), 1400);  // cta
    const t5 = setTimeout(() => setPhase(5), 2000);  // stats
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  }, [isReady]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with subtle Ken Burns */}
      <div className={`absolute inset-0 transition-opacity duration-[1.5s] ease-out ${phase >= 1 ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 hero-kenburns">
          <img
            src={heroConfig.backgroundImage}
            alt={heroConfig.mainTitle}
            className="w-full h-full object-cover scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center py-32 lg:py-40">
        
        {/* FLOATING PILL BADGE */}
        <div className={`flex justify-center mb-8 transition-all duration-700 ease-out ${phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
          <div className="group relative">
            {/* Glow effect behind badge */}
            <div className="absolute inset-0 bg-gold-500/30 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            
            {/* Main Badge */}
            <div className="relative inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-gold-500 via-gold-600 to-gold-500 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-default">
              {/* Animated sparkle icon */}
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
              
              {/* Text */}
              <span className="text-white font-sans text-sm md:text-base uppercase tracking-wider font-semibold">
                {heroConfig.scriptText}
              </span>
              
              {/* Divider dot */}
              <span className="text-white/60 text-lg">•</span>
              
              {/* Call to action inside badge */}
              <span className="text-white/90 font-sans text-xs md:text-sm uppercase tracking-wide">
                Édition 2026
              </span>
              
              {/* Small star decoration */}
              <Star className="w-3 h-3 text-white/80" />
            </div>
          </div>
        </div>

        {/* Divider line */}
        <div className={`mx-auto my-6 h-px bg-gold-500/50 transition-all duration-1000 ease-out ${phase >= 3 ? 'w-24 opacity-100' : 'w-0 opacity-0'}`} style={{ transitionDelay: '0.2s' }} />

        {/* Main Title */}
        <h1 className={`font-serif text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[6.5rem] text-white leading-[1.05] tracking-wide transition-all duration-1000 ease-out ${phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.3s' }}>
          {heroConfig.mainTitle}
        </h1>

        {/* ============================================================== */}
        {/* NEW: ORIGIN TAGLINE (Inserted between Title and CTA)           */}
        {/* ============================================================== */}
        {(heroConfig.originTagline || heroConfig.originSubtagline) && (
          <div className={`mt-8 flex flex-col items-center gap-2 text-center transition-all duration-800 ease-out ${phase >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '0.1s' }}>
            {heroConfig.originTagline && (
              <span className="font-script text-xl md:text-2xl text-gold-400 tracking-wide">
                {heroConfig.originTagline}
              </span>
            )}
            {heroConfig.originSubtagline && (
              <div className="flex items-center gap-3 text-xs md:text-sm text-white/80 uppercase tracking-[0.15em] font-light">
                <span className="w-6 h-px bg-gold-500/60" />
                {heroConfig.originSubtagline}
                <span className="w-6 h-px bg-gold-500/60" />
              </div>
            )}
          </div>
        )}
        {/* ============================================================== */}

        {/* CTA Button with Gold Underline Animation */}
        {heroConfig.ctaButtonText && (
          <div className={`mt-10 transition-all duration-700 ease-out ${phase >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="relative inline-block group">
              {/* Button */}
              <button
                onClick={() => scrollToSection(heroConfig.ctaTarget || '#wines')}
                className="btn-primary rounded-sm inline-flex items-center gap-2 relative z-10"
                aria-label={heroConfig.ctaButtonText}
              >
                {heroConfig.ctaButtonText}
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              
              {/* Gold underline that slides in from center on hover */}
              <div className="absolute -bottom-3 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-center"></div>
              
              {/* Subtle gold dot that appears at the end of underline */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-gold-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 scale-0 group-hover:scale-100"></div>
            </div>
          </div>
        )}
      </div>

      {/* Stats with count-up */}
      {heroConfig.stats.length > 0 && (
        <div className={`absolute bottom-20 left-0 right-0 z-10 transition-all duration-1000 ease-out ${phase >= 5 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="container-custom">
            <div className="grid gap-8 max-w-3xl mx-auto" style={{ gridTemplateColumns: `repeat(${heroConfig.stats.length}, minmax(0, 1fr))` }}>
              {heroConfig.stats.map((stat, index) => (
                <div key={index} className={`text-center ${index > 0 && index < heroConfig.stats.length ? 'border-l border-white/20' : ''}`}>
                  <div className="font-serif text-3xl md:text-4xl text-gold-500 mb-2 tabular-nums">
                    {counts[index]}{stat.suffix}
                  </div>
                  <div className="text-xs md:text-sm text-white/70 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />

      {/* Side decorative */}
      {heroConfig.decorativeText && (
        <div className={`absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 transition-opacity duration-1000 ${phase >= 4 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-gold-500/50 to-transparent" />
          <span className="text-gold-500 text-xs tracking-widest" style={{ writingMode: 'vertical-lr' }}>{heroConfig.decorativeText}</span>
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-gold-500/50 to-transparent" />
        </div>
      )}
    </section>
  );
}