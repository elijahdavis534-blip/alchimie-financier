import { useEffect, useRef } from 'react';
import { teamConfig } from '../config';

export function Team() {
  if (!teamConfig || !teamConfig.mainTitle) return null;

  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      id="team"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-white"
    >
      <div className="absolute right-0 top-1/4 w-64 h-64 bg-gold-200/30 rounded-full blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-48 h-48 bg-gold-200/30 rounded-full blur-3xl" />

      <div className="container-custom relative">
        <div className="fade-up text-center max-w-3xl mx-auto mb-16">
          <span className="font-script text-3xl text-gold-500 block mb-2">
            {teamConfig.scriptText}
          </span>
          <span className="text-gold-600 text-xs uppercase tracking-[0.2em] mb-4 block">
            {teamConfig.subtitle}
          </span>
          <h2 className="font-serif text-h1 text-gray-900 has-bar justify-center">
            {teamConfig.mainTitle}
          </h2>
          <p className="text-gray-600 mt-6 leading-relaxed">
            {teamConfig.description}
          </p>
        </div>

        {teamConfig.teamMembers && teamConfig.teamMembers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {teamConfig.teamMembers.map((member: any, index: number) => (
              <div
                key={member.id}
                className="scale-in group"
                style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
              >
                <div className="relative aspect-square rounded-lg overflow-hidden mb-5 shadow-md">
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {member.social && (
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                      {member.social.linkedin && (
                        <a
                          href={member.social.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1 bg-white rounded-full text-xs hover:bg-gold-500 hover:text-white transition-colors duration-300"
                        >
                          LinkedIn
                        </a>
                      )}
                      {member.social.email && (
                        <a
                          href={`mailto:${member.social.email}`}
                          className="px-3 py-1 bg-white rounded-full text-xs hover:bg-gold-500 hover:text-white transition-colors duration-300"
                        >
                          Email
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="text-center">
                  <h3 className="font-serif text-xl text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gold-600 text-sm uppercase tracking-wide font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}