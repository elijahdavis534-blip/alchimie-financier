import { useState, useEffect, useRef } from 'react';
import { History, Award, BookOpen } from 'lucide-react';
import { museumConfig } from '../config';

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  History, Award, BookOpen,
};

export function Museum() {
  // Null check: if config is empty, render nothing
  if (!museumConfig.mainTitle) return null;

  const [activeTab, setActiveTab] = useState(museumConfig.tabs[0]?.id || '');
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

  const activeTabData = museumConfig.tabs.find(tab => tab.id === activeTab);

  return (
    <section
      id="heritage"
      ref={sectionRef}
      className="w-full overflow-hidden bg-white"
      style={{ paddingTop: '3rem', paddingBottom: '3rem' }}
    >
      {/* Background Accent */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-gold-100/50 to-transparent pointer-events-none" />

      <div className="w-full max-w-full px-4 md:px-8 mx-auto">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Content */}
          <div className="w-full overflow-x-hidden">
            {/* Section Header */}
            <div className="slide-in-left mb-8">
              <span className="font-script text-2xl md:text-3xl text-gold-500 block mb-2">{museumConfig.scriptText}</span>
              <span className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-3 block">
                {museumConfig.subtitle}
              </span>
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-gray-900">
                {museumConfig.mainTitle}
              </h2>
            </div>

            {/* Introduction */}
            {museumConfig.introText && (
              <p className="fade-up text-gray-600 leading-relaxed mb-8 break-words" style={{ transitionDelay: '0.1s' }}>
                {museumConfig.introText}
              </p>
            )}

            {/* Tabs */}
            {museumConfig.tabs.length > 0 && (
              <div className="fade-up overflow-x-auto pb-2 mb-6" style={{ transitionDelay: '0.15s' }}>
                <div className="flex gap-2 min-w-max md:min-w-0">
                  {museumConfig.tabs.map((tab) => {
                    const IconComponent = iconMap[tab.icon];
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        aria-pressed={activeTab === tab.id}
                        className={`flex items-center gap-2 px-3 md:px-4 py-2 rounded-sm text-xs md:text-sm whitespace-nowrap transition-all duration-300 ${
                          activeTab === tab.id
                            ? 'bg-gold-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                        }`}
                      >
                        {IconComponent && <IconComponent className="w-3 h-3 md:w-4 md:h-4" />}
                        {tab.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab Content */}
            <div className="fade-up" style={{ transitionDelay: '0.2s' }}>
              {activeTabData && (
                <div className="p-4 md:p-6 bg-gray-50 rounded-lg border border-gray-100">
                  <h3 className="font-serif text-lg md:text-xl text-gray-900 mb-3 break-words">
                    {activeTabData.content.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4 break-words">
                    {activeTabData.content.description}
                  </p>
                  <div className="flex items-center gap-3 text-gold-600">
                    <div className="w-8 h-px bg-gold-500" />
                    <span className="text-xs md:text-sm font-medium break-words">
                      {activeTabData.content.highlight}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* ============================================================== */}
            {/* UPGRADED TIMELINE WITH SCROLL SNAP (CAROUSEL FEEL)              */}
            {/* ============================================================== */}
            {museumConfig.timeline.length > 0 && (
              <div className="fade-up mt-10" style={{ transitionDelay: '0.25s' }}>
                
                {/* Timeline Title - Uses the new timelineTitle field */}
                {museumConfig.timelineTitle && (
                  <h3 className="font-serif text-xl md:text-2xl text-gray-900 mb-6 inline-block">
                    {museumConfig.timelineTitle}
                  </h3>
                )}
                
                <div className="relative w-full">
                  {/* Fading edge effect to make it look like a reel */}
                  <div className="absolute left-0 top-0 bottom-0 w-12 z-20 bg-gradient-to-r from-white to-transparent pointer-events-none" />
                  <div className="absolute right-0 top-0 bottom-0 w-12 z-20 bg-gradient-to-l from-white to-transparent pointer-events-none" />

                  {/* The horizontal scroll track */}
                  <div className="overflow-x-auto px-4 scroll-smooth pb-4" style={{ scrollSnapType: 'x mandatory' }}>
                    <div className="flex gap-6 md:gap-10 w-max mx-auto relative pl-4 md:pl-8 pr-4 md:pr-8 pt-2">
                      {/* Background line */}
                      <div className="absolute top-3 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent opacity-60" />
                      
                      {museumConfig.timeline.map((event, idx) => (
                        <div 
                          key={event.year + idx} 
                          className="relative flex flex-col items-center min-w-[120px] md:min-w-[160px]"
                          style={{ scrollSnapAlign: 'center' }}
                        >
                          {/* DOT WITH GLOW AND BORDER */}
                          <div className="relative z-10 mb-3 transition-transform duration-300 hover:scale-110">
                            <div className="absolute -inset-1 bg-gold-500/20 rounded-full blur-md" />
                            <div className="w-4 h-4 rounded-full bg-white border-[2.5px] border-gold-500 shadow-sm relative z-10" />
                          </div>

                          {/* Year */}
                          <span className="font-serif text-sm md:text-base text-gold-600 font-semibold">
                            {event.year}
                          </span>
                          
                          {/* Event Title */}
                          <span className="text-xs md:text-sm text-gray-800 font-medium mt-1 text-center leading-tight">
                            {event.event}
                          </span>

                          {/* Description */}
                          {(event as any).description && (
                            <span className="text-[10px] md:text-xs text-gray-500 mt-1 text-center leading-relaxed max-w-[140px]">
                              {(event as any).description}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
            {/* ============================================================== */}

            {/* Founder Photo & Quote */}
            {museumConfig.quote.text && (
              <div className="fade-up mt-8 flex flex-wrap items-start gap-4 md:gap-6" style={{ transitionDelay: '0.3s' }}>
                {museumConfig.founderPhoto && (
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 border-gold-200 shadow-lg flex-shrink-0">
                    <img
                      src={museumConfig.founderPhoto}
                      alt={museumConfig.founderPhotoAlt}
                      loading="lazy"
                      className="w-full h-full object-cover sepia"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-[150px]">
                  {museumConfig.quote.prefix && (
                    <p className="font-script text-lg md:text-2xl text-gold-500 mb-1 break-words">
                      &ldquo;{museumConfig.quote.prefix}&rdquo;
                    </p>
                  )}
                  <p className="text-gray-600 text-xs md:text-sm italic break-words">
                    "{museumConfig.quote.text}"
                  </p>
                  {museumConfig.quote.attribution && (
                    <p className="text-gold-600 text-xs mt-2 break-words">
                      — {museumConfig.quote.attribution}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Image */}
          <div className="slide-in-right relative w-full mt-8 lg:mt-0" style={{ transitionDelay: '0.15s' }}>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-xl">
              {museumConfig.tabs.map((tab) => (
                <div
                  key={tab.id}
                  className={`absolute inset-0 transition-all duration-500 ${
                    activeTab === tab.id
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105'
                  }`}
                >
                  <img
                    src={tab.image}
                    alt={`${tab.name} - ${museumConfig.mainTitle}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                </div>
              ))}

              {/* Year Badge */}
              {museumConfig.yearBadge && (
                <div className="absolute top-4 right-4 w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/90 backdrop-blur-sm border border-gold-300 flex items-center justify-center shadow-lg">
                  <div className="text-center">
                    <div className="font-serif text-lg md:text-2xl text-gold-600">{museumConfig.yearBadge}</div>
                    <div className="text-[8px] md:text-[10px] text-gray-500 uppercase tracking-wider">{museumConfig.yearBadgeLabel}</div>
                  </div>
                </div>
              )}

              {/* Bottom Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                  <div>
                    {museumConfig.openingHoursLabel && <p className="text-gold-300 text-xs md:text-sm">{museumConfig.openingHoursLabel}</p>}
                    {museumConfig.openingHours && <p className="text-white text-sm md:text-base break-words">{museumConfig.openingHours}</p>}
                  </div>
                  {museumConfig.ctaButtonText && (
                    <button
                      onClick={() => {
                        const element = document.querySelector('#contact');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="btn-primary rounded-sm text-xs md:text-sm px-4 md:px-6 py-2"
                      aria-label={museumConfig.ctaButtonText}
                    >
                      {museumConfig.ctaButtonText}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}