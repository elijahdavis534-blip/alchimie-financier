import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, Star, Quote, X } from 'lucide-react';
import { newsConfig } from '../config';

export function News() {
  // Null check: if config is empty, render nothing
  if (!newsConfig.mainTitle) return null;

  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // State for shuffled testimonials (changes on every refresh)
  const [shuffledTestimonials, setShuffledTestimonials] = useState<any[]>([]);

  useEffect(() => {
    // Shuffle testimonials on component mount
    if (newsConfig.testimonials.length > 0) {
      const shuffled = [...newsConfig.testimonials]
        .sort(() => Math.random() - 0.5)
        .map(item => ({ ...item, uniqueId: crypto.randomUUID() })); // add unique ID for React keys
      setShuffledTestimonials(shuffled);
    }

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

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right, .scale-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Close modal function
  const closeModal = () => {
    setSelectedArticle(null);
    document.body.style.overflow = 'auto';
  };

  // Open modal function
  const openModal = (article: any) => {
    setSelectedArticle(article);
    document.body.style.overflow = 'hidden';
  };

  return (
    <section
      id="journal"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-gray-50"
    >
      {/* Decorative Elements */}
      <div className="absolute left-0 top-1/4 w-64 h-64 bg-gold-200/30 rounded-full blur-3xl" />
      <div className="absolute right-0 bottom-1/4 w-48 h-48 bg-gold-200/30 rounded-full blur-3xl" />

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="fade-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="font-script text-3xl text-gold-500 block mb-2">{newsConfig.scriptText}</span>
            <span className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-4 block">
              {newsConfig.subtitle}
            </span>
            <h2 className="font-serif text-h1 text-gray-900 has-bar">
              {newsConfig.mainTitle}
            </h2>
          </div>
          {newsConfig.viewAllText && (
            <button className="btn-dark rounded-sm flex items-center gap-2 group w-fit" aria-label={newsConfig.viewAllText}>
              {newsConfig.viewAllText}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          )}
        </div>

        {/* News Grid - INTERACTIVE */}
        {newsConfig.articles.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {newsConfig.articles.map((item, index) => (
              <article
                key={item.id}
                onClick={() => openModal(item)}
                className="fade-up cursor-pointer group"
                style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative aspect-[3/2] rounded-lg overflow-hidden mb-5 shadow-md transition-transform duration-300 group-hover:scale-[1.02]">
                  <img
                    src={item.image}
                    alt={`${item.title} - ${item.category}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gold-500/90 text-white text-xs rounded-sm">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>

                  <h3 className="font-serif text-h5 text-gray-900 mb-3 group-hover:text-gold-600 transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {item.excerpt}
                  </p>

                  {newsConfig.readMoreText && (
                    <span className="inline-flex items-center gap-2 text-gold-600 text-sm group-hover:underline">
                      {newsConfig.readMoreText}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* ============================================================== */}
        {/* BLOG MODAL                                                */}
        {/* ============================================================== */}
        {selectedArticle && (
          <div 
            className="fixed inset-0 z-[99999] flex items-end justify-center pointer-events-none"
            onClick={closeModal}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto animate-fade-in" />
            <div 
              className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-t-2xl shadow-2xl overflow-hidden pointer-events-auto animate-slide-up"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-gold-500 hover:text-white transition-all duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto max-h-[90vh]">
                <div className="relative w-full aspect-[2/1] md:aspect-[3/1]">
                  <img
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/60 to-white" />
                  <div className="absolute top-6 left-6 z-10">
                    <span className="px-4 py-1.5 bg-gold-500/90 text-white text-xs rounded-sm">
                      {selectedArticle.category}
                    </span>
                  </div>
                </div>

                <div className="relative -mt-8 p-6 md:p-12 max-w-3xl mx-auto z-10">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                    <Calendar className="w-4 h-4" />
                    <span>{selectedArticle.date}</span>
                  </div>

                  <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-6">
                    {selectedArticle.title}
                  </h2>

                  <div className="prose prose-lg prose-gold max-w-none text-gray-700 leading-relaxed">
                    <div dangerouslySetInnerHTML={{ __html: selectedArticle.content || "<p>Contenu de l'article à venir...</p>" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* HORIZONTAL SCROLLABLE TESTIMONIALS (Fixed stretching issue)    */}
        {/* ============================================================== */}
        {shuffledTestimonials.length > 0 && (
          <div className="mt-24">
            <div className="fade-up text-center mb-12">
              <span className="font-script text-3xl text-gold-500 block mb-2">{newsConfig.testimonialsScriptText}</span>
              <span className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-4 block">
                {newsConfig.testimonialsSubtitle}
              </span>
              <h2 className="font-serif text-h2 text-gray-900">
                {newsConfig.testimonialsMainTitle}
              </h2>
            </div>

            {/* Horizontal Scroll Container - FIXED with items-start and w-max */}
            <div className="relative w-full">
              <div 
                className="flex gap-6 overflow-x-auto pb-6 px-4 items-start snap-x snap-mandatory"
                style={{ scrollbarWidth: 'thin' }}
              >
                {shuffledTestimonials.map((t, index) => (
                  <div
                    key={`${t.uniqueId}-${index}`}
                    className="min-w-[340px] md:min-w-[380px] max-w-[380px] flex-shrink-0 p-8 bg-white rounded-lg border border-gray-100 shadow-sm relative hover:shadow-md transition-shadow duration-300 snap-center h-auto"
                  >
                    <Quote className="w-8 h-8 text-gold-200 absolute top-6 right-6" />
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />
                      ))}
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-6 italic">
                      "{t.text}"
                    </p>
                    <div>
                      <p className="text-gray-900 font-medium text-sm">{t.name}</p>
                      <p className="text-gray-500 text-xs">{t.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {/* ============================================================== */}

        {/* Story Section */}
        {newsConfig.storyTitle && (
          <div id="story" className="fade-up mt-24 pt-20 border-t border-gray-200" style={{ transitionDelay: '0.1s' }}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="slide-in-left">
                <span className="font-script text-3xl text-gold-500 block mb-2">{newsConfig.storyScriptText}</span>
                <span className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-4 block">
                  {newsConfig.storySubtitle}
                </span>
                <h2 className="font-serif text-h2 text-gray-900 mb-6">
                  {newsConfig.storyTitle}
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  {newsConfig.storyParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {newsConfig.storyTimeline.length > 0 && (
                  <div className="mt-8 grid grid-cols-3 gap-4">
                    {newsConfig.storyTimeline.map((item, index) => (
                      <div key={index} className="text-center p-4 bg-white rounded-lg border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-gold-200">
                        <div className="font-serif text-2xl text-gold-500 mb-1">{item.value}</div>
                        <div className="text-xs text-gray-500">{item.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="slide-in-right relative">
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-xl group">
                  {newsConfig.storyImage && (
                    <>
                      <img
                        src={newsConfig.storyImage}
                        alt={newsConfig.storyImageCaption}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </>
                  )}
                </div>

                {newsConfig.storyQuote.text && (
                  <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl">
                    {newsConfig.storyQuote.prefix && (
                      <p className="font-script text-2xl text-gold-500 mb-1">{newsConfig.storyQuote.prefix}</p>
                    )}
                    <p className="text-gray-700 italic text-sm leading-relaxed mb-2">
                      "{newsConfig.storyQuote.text}"
                    </p>
                    {newsConfig.storyQuote.attribution && (
                      <p className="text-gold-600 text-xs">— {newsConfig.storyQuote.attribution}</p>
                    )}
                  </div>
                )}

                <div className="absolute -top-4 -right-4 w-full h-full border border-gold-300/50 rounded-lg -z-10" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}