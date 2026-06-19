import React, { useEffect, useRef, useState } from 'react';
import siteContent from '../lib/siteContent';

const AboutSection: React.FC = () => {
  const { about } = siteContent;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-32 bg-background"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        {/* Section Label */}
        <div
          className={`text-center transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-secondary text-sm font-semibold uppercase tracking-wider mb-4">
            {about.label}
          </p>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-6 tracking-tight">
            {about.heading}
          </h2>

          {/* Body Paragraphs */}
          <div className="space-y-6 text-lg leading-relaxed text-text-muted max-w-3xl mx-auto">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`transition-all duration-600 delay-${index * 100} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Stats Row */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 transition-all duration-600 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {about.stats.map((stat, index) => (
            <div
              key={index}
              className="text-center"
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <div className="text-5xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-text-muted text-base">
                {stat.label}
                <br />
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
