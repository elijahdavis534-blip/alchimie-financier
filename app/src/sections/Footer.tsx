import { useState } from 'react';
import { Users, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube, ArrowUp, CheckCircle } from 'lucide-react';
import { footerConfig } from '../config';

// Custom TikTok icon component
const TikTokIcon = ({ className }: { className?: string }) => (
  <img 
    src="/images/tiktok.svg" 
    alt="TikTok" 
    className={className}
    style={{ filter: 'opacity(0.6)' }}
  />
);

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube, ArrowUp,
  Tiktok: TikTokIcon,
};

export function Footer() {
  // Null check: if config is empty, render nothing
  if (!footerConfig.brandName) return null;

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    try {
      const response = await fetch(footerConfig.newsletterEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newsletterEmail,
        }),
      });

      if (response.ok) {
        setNewsletterStatus('success');
        setNewsletterEmail('');
      } else {
        setNewsletterStatus('error');
      }
    } catch {
      setNewsletterStatus('error');
    }

    setTimeout(() => setNewsletterStatus('idle'), 4000);
  };

  return (
    <footer className="relative border-t border-gray-200 bg-gray-50" role="contentinfo">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            {/* ICON CHANGED - Users instead of TrendingUp */}
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-8 h-8 text-gold-500" aria-hidden="true" />
              <div>
                <span className="font-serif text-xl text-gray-900 block">{footerConfig.brandName}</span>
                {footerConfig.tagline && (
                  <span className="text-[10px] text-gold-500 tracking-widest uppercase">{footerConfig.tagline}</span>
                )}
              </div>
            </div>
            {footerConfig.description && (
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {footerConfig.description}
              </p>
            )}
            {/* Social Links */}
            {footerConfig.socialLinks.length > 0 && (
              <nav aria-label="Social media links">
                <div className="flex gap-3">
                  {footerConfig.socialLinks.map((social) => {
                    const IconComponent = iconMap[social.icon];
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        aria-label={social.label}
                        className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gold-500 hover:border-gold-500 hover:text-white transition-all duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {IconComponent && <IconComponent className="w-4 h-4" />}
                      </a>
                    );
                  })}
                </div>
              </nav>
            )}
          </div>

          {/* Link Groups */}
          {footerConfig.linkGroups.map((group, index) => (
            <nav key={index} aria-label={group.title}>
              <h3 className="font-serif text-lg text-gray-900 mb-5">{group.title}</h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-600 text-sm hover:text-gold-600 transition-colors"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact Info + Newsletter */}
          <div>
            {footerConfig.contactItems.length > 0 && (
              <>
                <h3 className="font-serif text-lg text-gray-900 mb-5">Contact Us</h3>
                <ul className="space-y-4">
                  {footerConfig.contactItems.map((item, index) => {
                    const IconComponent = iconMap[item.icon];
                    return (
                      <li key={index} className="flex items-start gap-3">
                        {IconComponent && <IconComponent className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" aria-hidden="true" />}
                        <span className="text-gray-600 text-sm">{item.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}

            {/* Newsletter */}
            {footerConfig.newsletterLabel && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-gray-600 text-sm mb-3">{footerConfig.newsletterLabel}</p>
                {newsletterStatus === 'success' ? (
                  <div className="flex items-center gap-2 text-green-600 text-sm">
                    <CheckCircle className="w-4 h-4" />
                    <span>{footerConfig.newsletterSuccessText}</span>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletter} className="flex gap-2">
                    <label htmlFor="newsletter-email" className="sr-only">{footerConfig.newsletterLabel}</label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder={footerConfig.newsletterPlaceholder}
                      required
                      autoComplete="email"
                      className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-sm text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-gold-500 text-white text-sm rounded-sm hover:bg-gold-600 transition-colors"
                    >
                      {footerConfig.newsletterButtonText}
                    </button>
                  </form>
                )}
                {newsletterStatus === 'error' && (
                  <p className="text-red-500 text-xs mt-2">{footerConfig.newsletterErrorText}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar - WITH CLARITY EDGE LOGO AND POWERED BY TEXT */}
      <div className="border-t border-gray-200 bg-white">
        <div className="container-custom py-8">
          
          {/* Clarity Edge Logo - Centered and Visible */}
          <div className="flex justify-center mb-4">
            <img 
              src="/images/color1_icon_transparent_background clarity.png"
              alt="Clarity Edge"
              className="h-12 md:h-14 w-auto"
            />
          </div>

          {/* Powered by Clarity Edge Text */}
          <div className="flex justify-center mb-4">
            <p className="text-gray-500 text-sm">
              Powered by <span className="text-gray-500 font-semibold">Clarity Edge</span>
            </p>
          </div>

          {/* Copyright and Legal Links - ONLY Politique de confidentialité redirects */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-gray-400 text-xs">
            <span>© 2026 Alchimie Financière. Tous droits réservés.</span>
            <span className="hidden md:inline">•</span>
            
            {/* Politique de confidentialité - ONLY THIS OPENS EXTERNAL LINK */}
            <a 
              href="https://alchimiefinanciere.com/politique-condition-alchimie-financiere"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-600 transition-colors"
            >
              Politique de confidentialité
            </a>
            
            <span className="hidden md:inline">•</span>
            
            {/* Conditions d'utilisation - Does NOT open external link */}
            <button 
              className="hover:text-gold-600 transition-colors"
            >
              Conditions d'utilisation
            </button>
            
            <span className="hidden md:inline">•</span>
            
            {/* Avis légal - Does NOT open external link */}
            <button 
              className="hover:text-gold-600 transition-colors"
            >
              Avis légal
            </button>
          </div>

          {/* ICP Text */}
          {footerConfig.icpText && (
            <div className="flex justify-center mt-3">
              <p className="text-gray-400 text-xs">{footerConfig.icpText}</p>
            </div>
          )}

          {/* Back to Top Button */}
          {footerConfig.backToTopText && (
            <div className="flex justify-center mt-5">
              <button
                onClick={scrollToTop}
                className="flex items-center gap-2 text-gray-500 text-xs hover:text-gold-600 transition-colors group"
                aria-label={footerConfig.backToTopText}
              >
                <span>{footerConfig.backToTopText}</span>
                <div className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                  <ArrowUp className="w-3 h-3" />
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Age Verification Note */}
      {footerConfig.ageVerificationText && (
        <div className="bg-gray-100 py-3">
          <div className="container-custom">
            <p className="text-center text-gray-500 text-xs">
              {footerConfig.ageVerificationText}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}