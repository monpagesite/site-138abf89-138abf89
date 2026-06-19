import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import siteContent from '../lib/siteContent';

const SpecialtiesSection: React.FC = () => {
  const { specialties } = siteContent;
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
      id="specialties"
      ref={sectionRef}
      className="py-20 md:py-32 bg-background"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text tracking-tight">
            {specialties.heading}
          </h2>
        </div>

        {/* Thali Section - Asymmetric Layout */}
        <div className="mb-20">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
            {/* Image - Left 40% */}
            <div
              className={`md:col-span-2 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src={specialties.thali.image}
                  alt={specialties.thali.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
              </div>
            </div>

            {/* Content - Right 60% */}
            <div
              className={`md:col-span-3 transition-all duration-600 delay-200 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="bg-surface rounded-3xl p-8 md:p-10 shadow-lg">
                <h3 className="text-3xl md:text-4xl font-bold text-text mb-4">
                  {specialties.thali.title}
                </h3>
                <p className="text-lg text-text-muted leading-relaxed mb-6">
                  {specialties.thali.description}
                </p>

                {/* Items List */}
                <ul className="space-y-3 mb-6">
                  {specialties.thali.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-text-muted">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div className="text-3xl font-bold text-primary">
                    ₹{specialties.thali.price}
                  </div>
                  <button className="bg-accent text-white px-6 py-3 rounded-full font-semibold hover:scale-105 hover:shadow-lg transition-all duration-200">
                    {specialties.orderButton}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tiffin Section - Reversed Asymmetric Layout */}
        <div>
          <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
            {/* Content - Left 60% */}
            <div
              className={`md:col-span-3 order-2 md:order-1 transition-all duration-600 delay-200 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="bg-surface rounded-3xl p-8 md:p-10 shadow-lg">
                <h3 className="text-3xl md:text-4xl font-bold text-text mb-4">
                  {specialties.tiffin.title}
                </h3>
                <p className="text-lg text-text-muted leading-relaxed mb-6">
                  {specialties.tiffin.description}
                </p>

                {/* Items List */}
                <ul className="space-y-3 mb-6">
                  {specialties.tiffin.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-text-muted">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div className="text-3xl font-bold text-primary">
                    ₹{specialties.tiffin.price}
                    <span className="text-sm font-normal text-text-muted ml-2">முதல்</span>
                  </div>
                  <button className="bg-accent text-white px-6 py-3 rounded-full font-semibold hover:scale-105 hover:shadow-lg transition-all duration-200">
                    {specialties.orderButton}
                  </button>
                </div>
              </div>
            </div>

            {/* Image - Right 40% */}
            <div
              className={`md:col-span-2 order-1 md:order-2 transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src={specialties.tiffin.image}
                  alt={specialties.tiffin.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesSection;
