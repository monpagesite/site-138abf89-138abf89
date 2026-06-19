import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import siteContent from '../lib/siteContent';

const MenuHighlightsSection: React.FC = () => {
  const { menuHighlights } = siteContent;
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="py-20 md:py-32 bg-surface"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-secondary text-sm font-semibold uppercase tracking-wider mb-4">
            {menuHighlights.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4 tracking-tight">
            {menuHighlights.heading}
          </h2>
          <p className="text-lg text-text-muted">
            {menuHighlights.subtext}
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuHighlights.items.map((item, index) => (
            <div
              key={item.id}
              className={`bg-background rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image Area */}
              <div className="aspect-[4/3] bg-surface relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-accent text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg">
                  ₹{item.price}
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-text mb-3 group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <p className="text-text-muted leading-relaxed mb-4">
                  {item.description}
                </p>
                <button className="text-primary font-semibold hover:gap-2 inline-flex items-center gap-1 transition-all">
                  {menuHighlights.orderButton}
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuHighlightsSection;
