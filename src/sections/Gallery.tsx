// src/sections/Gallery.tsx
import { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryConfig } from '../config';

export function Gallery() {
  // Null check: if config is empty, render nothing
  if (!galleryConfig.mainTitle || galleryConfig.images.length === 0) return null;

  const [selectedImage, setSelectedImage] = useState<number | null>(null);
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

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .scale-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Open lightbox
  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  // Close lightbox
  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = '';
  };

  // Navigate lightbox
  const prevImage = () => {
    setSelectedImage((prev) => 
      prev !== null ? (prev - 1 + galleryConfig.images.length) % galleryConfig.images.length : null
    );
  };

  const nextImage = () => {
    setSelectedImage((prev) => 
      prev !== null ? (prev + 1) % galleryConfig.images.length : null
    );
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="section-padding relative overflow-hidden bg-gray-50"
      >
        {/* Decorative Elements */}
        <div className="absolute left-0 top-1/4 w-64 h-64 bg-gold-200/30 rounded-full blur-3xl" />
        <div className="absolute right-0 bottom-1/4 w-48 h-48 bg-gold-200/30 rounded-full blur-3xl" />

        <div className="container-custom relative">
          {/* Section Header */}
          <div className="fade-up text-center max-w-3xl mx-auto mb-12">
            <span className="font-script text-3xl text-gold-500 block mb-2">
              {galleryConfig.scriptText}
            </span>
            <span className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-4 block">
              {galleryConfig.subtitle}
            </span>
            <h2 className="font-serif text-h1 text-gray-900 has-bar justify-center">
              {galleryConfig.mainTitle}
            </h2>
            {galleryConfig.description && (
              <p className="text-gray-600 mt-6 leading-relaxed">
                {galleryConfig.description}
              </p>
            )}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {galleryConfig.images.map((image, index) => (
              <div
                key={image.id || index}
                className="scale-in group relative aspect-square rounded-lg overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
                style={{ transitionDelay: `${0.05 + index * 0.05}s` }}
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <p className="text-white text-sm font-medium">{image.title}</p>
                    <p className="text-white/70 text-xs">{image.description}</p>
                  </div>
                </div>

                {/* Category Badge (Optional) */}
                {image.category && (
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-gold-500/90 text-white text-[10px] rounded-sm uppercase tracking-wider">
                      {image.category}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* View More Link (Optional) */}
          {galleryConfig.viewMoreText && (
            <div className="fade-up text-center mt-10" style={{ transitionDelay: '0.2s' }}>
              <button
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-dark rounded-sm inline-flex items-center gap-2 group"
              >
                {galleryConfig.viewMoreText}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ============================================
          LIGHTBOX — Fullscreen Image Viewer
          ============================================ */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[99999] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-gold-500 transition-colors z-10"
            aria-label="Close gallery"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Image Counter */}
          <div className="absolute top-6 left-6 text-white/60 text-sm z-10">
            {selectedImage + 1} / {galleryConfig.images.length}
          </div>

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryConfig.images[selectedImage].src}
              alt={galleryConfig.images[selectedImage].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            
            {/* Image Description */}
            {(galleryConfig.images[selectedImage].title || galleryConfig.images[selectedImage].description) && (
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                <p className="text-white text-lg font-serif">
                  {galleryConfig.images[selectedImage].title}
                </p>
                <p className="text-white/70 text-sm">
                  {galleryConfig.images[selectedImage].description}
                </p>
              </div>
            )}
          </div>

          {/* Navigation Arrows */}
          {galleryConfig.images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-2"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-10 h-10" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-2"
                aria-label="Next image"
              >
                <ChevronRight className="w-10 h-10" />
              </button>
            </>
          )}

          {/* Thumbnails */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-[80vw] px-4">
            {galleryConfig.images.map((image, index) => (
              <button
                key={index}
                onClick={(e) => { e.stopPropagation(); setSelectedImage(index); }}
                className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all duration-300 flex-shrink-0 ${
                  index === selectedImage
                    ? 'border-gold-500 scale-110'
                    : 'border-white/30 hover:border-white/60'
                }`}
              >
                <img
                  src={image.src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}