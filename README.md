# அம்மா உணவகம் (Amma Restaurant)

A beautiful, production-ready marketing website for a traditional Tamil restaurant, built with modern web technologies.

## 🎨 Design System

### Aesthetic
**Warm Traditional Tamil** — Combines warm, friendly aesthetics with editorial refinement. Features deep terracotta reds and saffron golds that evoke traditional Tamil cuisine and temple architecture.

### Color Palette
- **Primary:** #C84B31 (Terracotta Red)
- **Secondary:** #D4A574 (Warm Gold)
- **Accent:** #8B2500 (Deep Maroon)
- **Background:** #FFF8F0 (Warm Ivory)
- **Surface:** #FFF3E6 (Lighter Cream)
- **Text:** #2C1810 (Dark Brown)

### Typography
- **Headings:** Playfair Display (Tamil + Latin heritage feel)
- **Body:** Source Sans Pro (Professional & readable)
- **Tamil:** Noto Sans Tamil (Excellent Tamil rendering)

## 🚀 Features

- ✨ Single-page application with smooth scroll navigation
- 📱 Fully responsive design (mobile-first approach)
- 🎭 Scroll-triggered reveal animations
- 🎨 Warm, traditional Tamil aesthetic
- ♿ Accessible (semantic HTML, proper contrast ratios)
- 🌐 Full Tamil language support
- 📝 Contact form with validation
- 🗺️ Location and business hours display

## 📦 Tech Stack

- **Framework:** Vite + React 18
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Playfair Display, Source Sans Pro, Noto Sans Tamil)

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── Header.tsx       # Fixed navigation header
│   ├── HeroSection.tsx  # Hero with CTA
│   ├── AboutSection.tsx # About the restaurant
│   ├── MenuHighlightsSection.tsx  # Featured dishes
│   ├── SpecialtiesSection.tsx     # Thali & Tiffin offerings
│   ├── TestimonialsSection.tsx    # Customer reviews
│   ├── ContactSection.tsx         # Contact form & info
│   └── Footer.tsx       # Site footer
├── lib/
│   └── siteContent.ts   # All site content and data
├── App.tsx              # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles & theme
```

## 🎯 Page Sections

1. **Hero** - Full-height welcome with headline and dual CTAs
2. **About** - Restaurant story, heritage, and statistics
3. **Menu Highlights** - 6 featured signature dishes
4. **Specialties** - Tamil Thali and Tiffin varieties
5. **Testimonials** - Customer reviews (3-card grid)
6. **Contact** - Address, hours, map, contact form
7. **Footer** - Full contact details and social links

## 🛠️ Development

Install dependencies:
```bash
npm install
```

Start development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📝 Content Management

All site content is centralized in `src/lib/siteContent.ts`. To update:
- Menu items and prices
- Contact information
- Testimonials
- Business hours
- Any text content

Simply edit the siteContent object - no need to touch component files.

## 🎨 Customization

### Colors
Update theme colors in:
- `src/index.css` (CSS custom properties)
- `tailwind.config.js` (Tailwind theme)

### Fonts
Change fonts in:
- `src/index.css` (@import and body styles)
- `tailwind.config.js` (fontFamily)

### Images
Replace image URLs in `src/lib/siteContent.ts`

## 🌐 Deployment

This site is optimized for deployment on Vercel, Netlify, or any static hosting service.

Build command: `npm run build`
Output directory: `dist`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- AA contrast ratios (12.6:1 on backgrounds)
- Screen reader friendly
- Focus indicators on all interactive elements

## 📄 License

Private project for அம்மா உணவகம்.

---

**Built with ❤️ for traditional Tamil cuisine**
