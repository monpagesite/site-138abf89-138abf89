import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import siteContent from '../lib/siteContent';

const ContactSection: React.FC = () => {
  const { contact } = siteContent;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('உங்கள் செய்தி அனுப்பப்பட்டது! நாங்கள் விரைவில் தொடர்பு கொள்வோம்.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 md:py-32 bg-background"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-secondary text-sm font-semibold uppercase tracking-wider mb-4">
            {contact.label}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4 tracking-tight">
            {contact.heading}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {contact.subtext}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Contact Info & Map */}
          <div
            className={`transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            {/* Contact Info Cards */}
            <div className="space-y-6 mb-8">
              {/* Address */}
              <div className="bg-surface rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text mb-2">
                      {contact.info.address.label}
                    </h3>
                    <p className="text-text-muted whitespace-pre-line">
                      {contact.info.address.value}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-surface rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text mb-2">
                      {contact.info.phone.label}
                    </h3>
                    <a
                      href={`tel:${contact.info.phone.value}`}
                      className="text-text-muted hover:text-primary transition-colors"
                    >
                      {contact.info.phone.value}
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-surface rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text mb-2">
                      {contact.info.email.label}
                    </h3>
                    <a
                      href={`mailto:${contact.info.email.value}`}
                      className="text-text-muted hover:text-primary transition-colors"
                    >
                      {contact.info.email.value}
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-surface rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text mb-2">
                      {contact.info.hours.label}
                    </h3>
                    <p className="text-text-muted whitespace-pre-line">
                      {contact.info.hours.value}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-3xl overflow-hidden shadow-xl aspect-video">
              <img
                src={contact.mapPlaceholder}
                alt="உணவகத்தின் இடம்"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div
            className={`transition-all duration-600 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="bg-surface rounded-3xl p-8 md:p-10 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-bold text-text mb-6">
                {contact.form.heading}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-text font-semibold mb-2"
                  >
                    {contact.form.fields.name.label}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={contact.form.fields.name.placeholder}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-text placeholder-text-muted focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-text font-semibold mb-2"
                  >
                    {contact.form.fields.email.label}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={contact.form.fields.email.placeholder}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-text placeholder-text-muted focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-text font-semibold mb-2"
                  >
                    {contact.form.fields.phone.label}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder={contact.form.fields.phone.placeholder}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-text placeholder-text-muted focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-text font-semibold mb-2"
                  >
                    {contact.form.fields.message.label}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder={contact.form.fields.message.placeholder}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-background text-text placeholder-text-muted focus:border-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-[1.02] hover:shadow-xl transition-all duration-200"
                >
                  {contact.form.submitButton}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
