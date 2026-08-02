import { useState, useEffect, useRef } from 'react';
import { Calculator, FileText, Infinity, RefreshCw, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { wineShowcaseConfig } from '../config';

// Icon lookup map
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator, FileText, Infinity, RefreshCw,
};

export function WineShowcase() {
  if (!wineShowcaseConfig.mainTitle || wineShowcaseConfig.wines.length === 0) return null;

  const [activeWine, setActiveWine] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const wines = wineShowcaseConfig.wines;
  const features = wineShowcaseConfig.features;
  const quote = wineShowcaseConfig.quote;
  const wine = wines[activeWine];

  const nextWine = () => setActiveWine((prev) => (prev + 1) % wines.length);
  const prevWine = () => setActiveWine((prev) => (prev - 1 + wines.length) % wines.length);

  return (
    <section
      id="wines"
      ref={sectionRef}
      className="w-full overflow-hidden bg-white relative"
    >
      {/* Decorative Background Split */}
      <div className="absolute inset-0 z-0 flex flex-col lg:flex-row">
        {/* Left Column Background - Warm Cream */}
        <div className="w-full lg:w-[55%] h-[40%] lg:h-full bg-[#fefbf6] relative">
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: `radial-gradient(#e9a41a 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }} />
        </div>
        {/* Right Column Background - White */}
        <div className="w-full lg:w-[45%] h-[60%] lg:h-full bg-white" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        
        {/* Section Title */}
        <div className="text-center mb-10 md:mb-16 slide-in-left">
          <span className="font-script text-2xl md:text-3xl text-gold-500 block mb-2">{wineShowcaseConfig.scriptText}</span>
          <span className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-3 block">
            {wineShowcaseConfig.subtitle}
          </span>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-gray-900">
            {wineShowcaseConfig.mainTitle}
          </h2>
        </div>

        {/* Tabs */}
        <div className="mb-10 md:mb-16 overflow-x-auto pb-2">
          <div className="flex justify-start md:justify-center gap-2 min-w-max md:min-w-0 px-4 md:px-0">
            {wines.map((w, i) => (
              <button
                key={w.id}
                onClick={() => setActiveWine(i)}
                className={`px-4 md:px-6 py-2.5 md:py-3.5 rounded-sm text-xs md:text-sm whitespace-nowrap transition-all duration-300 font-medium ${
                  i === activeWine
                    ? 'bg-gold-500 text-white shadow-md shadow-gold-500/20'
                    : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200 border border-transparent'
                }`}
              >
                {w.name}
              </button>
            ))}
          </div>
        </div>

        {/* Main Layout: 2-Column Grid (Text Left, Image Right) */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Text, Stats, Features & Quote */}
          <div className="slide-in-left flex flex-col w-full max-w-xl lg:max-w-full mx-auto">
            
            {/* Title & Description */}
            <div className="flex flex-wrap items-baseline gap-3 mb-6">
              <span className="font-serif text-5xl md:text-6xl lg:text-7xl text-gold-300 leading-none">
                {wine.year}
              </span>
              <div className="flex-1 min-w-[120px]">
                <h3 className="font-serif text-2xl md:text-3xl text-gray-900 leading-tight">
                  {wine.name}
                </h3>
                <span className="font-script text-base md:text-lg text-gold-500 block">
                  {wine.subtitle}
                </span>
              </div>
            </div>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4">
              {wine.description}
            </p>
            <p className="text-gray-500 text-sm md:text-base mb-6">
              {wine.tastingNotes}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mb-8 border-t border-gray-200/80 pt-6">
              <div className="text-center md:text-left">
                <div className="font-serif text-lg md:text-xl text-gold-600">{wine.alcohol}</div>
                <div className="text-[10px] md:text-[11px] text-gray-400 uppercase tracking-wider">Revenus</div>
              </div>
              <div className="text-center md:text-left">
                <div className="font-serif text-lg md:text-xl text-gold-600">{wine.temperature}</div>
                <div className="text-[10px] md:text-[11px] text-gray-400 uppercase tracking-wider">Sessions</div>
              </div>
              <div className="text-center md:text-left">
                <div className="font-serif text-lg md:text-xl text-gold-600">{wine.aging}</div>
                <div className="text-[10px] md:text-[11px] text-gray-400 uppercase tracking-wider">Accès</div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary rounded-sm flex items-center justify-center gap-2 group text-sm px-6 py-3 w-full md:w-fit shadow-lg shadow-gold-500/20 mb-10"
            >
              {wineShowcaseConfig.mainTitle}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            {/* MOVED HERE: Features & Philosophy (Now on the left side) */}
            <div className="space-y-4 mb-6">
              {features.map((feature) => {
                const IconComponent = iconMap[feature.icon] || Calculator;
                return (
                  <div key={feature.title} className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/50 transition-colors duration-200 border border-transparent hover:border-gold-100/50 group">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border border-gold-200 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500 transition-colors duration-200">
                      <IconComponent className="w-4 h-4 md:w-5 md:h-5 text-gold-500 group-hover:text-white transition-colors duration-200" />
                    </div>
                    <div>
                      <h3 className="font-serif text-base md:text-lg text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {quote.text && (
              <div className="p-6 md:p-8 bg-white/60 backdrop-blur-sm border-l-2 border-gold-500 rounded-r-lg relative overflow-hidden shadow-sm">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold-200/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                {quote.prefix && <p className="font-script text-xl md:text-2xl text-gold-500 mb-1">{quote.prefix}</p>}
                <p className="text-gray-700 text-sm md:text-base italic leading-relaxed">"{quote.text}"</p>
                {quote.attribution && <p className="text-gold-600 text-xs mt-2 font-medium">— {quote.attribution}</p>}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Glassmorphism Image Container (Stands alone) */}
          <div className="slide-in-right flex justify-center items-center w-full">
            <div className="relative w-full max-w-[400px] md:max-w-[480px] lg:max-w-[520px]">
              
              {/* Glow behind image */}
              <div className="absolute -inset-4 flex items-center justify-center pointer-events-none">
                <div className={`w-64 h-64 md:w-72 md:h-72 ${wine.glowColor} rounded-full blur-3xl opacity-50`} />
              </div>

              {/* Glassmorphism Card - Added border-2 border-white to give it definition against backgrounds */}
              <div className="relative bg-white/70 backdrop-blur-md border-2 border-white rounded-2xl shadow-2xl shadow-gray-900/10 p-6 pb-10 z-0 flex flex-col items-center">
                
                {/* Aspect Ratio Container for the Image */}
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-xl bg-white/40">
                  {wines.map((w, i) => (
                    <img
                      key={w.id}
                      src={w.image}
                      alt={w.name}
                      loading={i === 0 ? undefined : 'lazy'}
                      style={w.filter ? { filter: w.filter } : undefined}
                      className={`absolute inset-0 w-full h-full object-contain transition-all duration-700 ${
                        i === activeWine
                          ? 'opacity-100 scale-100 translate-y-0 z-10'
                          : i < activeWine
                            ? 'opacity-0 scale-90 -translate-y-6 pointer-events-none'
                            : 'opacity-0 scale-90 translate-y-6 pointer-events-none'
                      }`}
                    />
                  ))}
                </div>

                {/* Pagination Controls - Fixed to bottom of the glass card */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-5 z-20 bg-white/90 backdrop-blur-sm px-5 py-2 rounded-full shadow-md border border-gray-100/80">
                  <button 
                    onClick={prevWine} 
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gold-50 transition-colors duration-200"
                    aria-label="Previous program"
                  >
                    <ChevronLeft className="w-4 h-4 text-gray-600" />
                  </button>
                  
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-serif text-sm text-gold-500 leading-none">{activeWine + 1}</span>
                    <span className="text-gray-300 text-xs leading-none mx-0.5">/</span>
                    <span className="font-serif text-sm text-gray-400 leading-none">{wines.length}</span>
                  </div>
                  
                  <button 
                    onClick={nextWine} 
                    className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-gold-50 transition-colors duration-200"
                    aria-label="Next program"
                  >
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}