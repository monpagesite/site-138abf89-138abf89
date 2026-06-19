import React from 'react';
import { ChevronDown } from 'lucide-react';
import siteContent from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const { hero } = siteContent;

  return (
    <section
      id="hero"
      className="min-h-screen relative bg-gradient-to-b from-background to-surface overflow-hidden"
    >
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #C84B31 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left Content - 60% */}
          <div className="md:col-span-3 z-10">
            {/* Badge */}
            <div className="inline-block rounded-full bg-primary/10 text-primary px-4 py-2 text-sm font-semibold mb-6">
              {hero.badge}
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-bold text-text leading-[0.95] tracking-tight mb-6">
              {hero.headline.line1}
              <br />
              <span className="text-primary">{hero.headline.line2}</span>
            </h1>

            {/* Subtext */}
            <p className="text-xl md:text-2xl text-text-muted leading-relaxed max-w-xl mb-10">
              {hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-200 shadow-lg">
                {hero.ctaPrimary}
              </button>
              <button className="border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary hover:text-white transition-all duration-300">
                {hero.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Right Visual - 40% */}
          <div className="md:col-span-2 relative">
            {/* Decorative banana leaf silhouette */}
            <div className="absolute -top-20 -right-20 w-96 h-96 opacity-[0.08] pointer-events-none">
              <svg viewBox="0 0 200 200" className="w-full h-full text-primary">
                <ellipse cx="100" cy="100" rx="80" ry="90" fill="currentColor" transform="rotate(-25 100 100)" />
                <ellipse cx="100" cy="100" rx="70" ry="85" fill="currentColor" transform="rotate(-20 100 100)" opacity="0.7" />
              </svg>
            </div>

            {/* Image */}
            <div className="relative w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={hero.image}
                alt={hero.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
          <ChevronDown className="text-primary animate-bounce w-8 h-8 mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
