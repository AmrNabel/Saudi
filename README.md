# Saudi Arabia Business Setup Landing Page

A fully optimized Next.js 15 landing page for Saudi Arabia business setup and premium residency services.

## Features

- ✅ Next.js 15 with App Router
- ✅ TypeScript with strict mode
- ✅ Material UI (MUI) v6 with custom theme
- ✅ Fully responsive (mobile-first)
- ✅ SEO optimized (metadata, Open Graph, JSON-LD)
- ✅ Performance optimized (dynamic imports, code splitting)
- ✅ Accessibility compliant (WCAG 2.1 AA)
- ✅ All layouts use MUI Box (no Grid, no absolute positioning)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

## Project Structure

```
.
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with theme
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   └── metadata.ts        # SEO metadata
├── components/
│   ├── layout/            # Header, Footer
│   ├── sections/          # All page sections
│   ├── ui/                # Reusable UI components
│   └── common/            # Logo, Button
├── hooks/                 # Custom React hooks
├── theme/                 # MUI theme configuration
├── types/                 # TypeScript type definitions
└── public/                # Static assets
    └── images/            # Image assets
```

## Sections

1. **Header** - Navigation with logo and CTA
2. **Hero** - Main headline with background image
3. **Companies** - Partner company logos
4. **Services** - Core services grid
5. **Benefits** - Premium residency benefits
6. **Why Choose** - Investment benefits
7. **Trust** - Trust indicators
8. **CTA** - Call-to-action section
9. **Post-Setup** - Support services
10. **Contact** - Contact form and information
11. **Footer** - Multi-column footer

## Image Assets

Place optimized images in the following directories:

- `public/images/hero-background.jpg` - Hero section background
- `public/images/companies/*.png` - Company logos
- `public/images/benefits/*.jpg` - Benefits section images
- `public/images/cta-image.jpg` - CTA section image
- `public/images/world-map-bg.png` - Contact section background

## Performance Targets

- Lighthouse Performance: ≥ 95
- Lighthouse Accessibility: ≥ 95
- Lighthouse SEO: 100
- Lighthouse Best Practices: ≥ 95

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2024 Al Minia Company. All rights reserved.
