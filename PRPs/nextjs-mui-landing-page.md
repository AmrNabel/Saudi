name: "Next.js MUI Landing Page - Business Setup & Premium Residency"
description: |
Convert PNG design into fully optimized Next.js 15 application with React, TypeScript, and Material UI (MUI), implementing a complete landing page for Saudi Arabia business setup and premium residency services.

## Purpose

Template optimized for AI agents to implement features with sufficient context and self-validation capabilities to achieve working code through iterative refinement.

## Core Principles

1. **Context is King**: Include ALL necessary documentation, examples, and caveats
2. **Validation Loops**: Provide executable tests/lints the AI can run and fix
3. **Information Dense**: Use keywords and patterns from the codebase
4. **Progressive Success**: Start simple, validate, then enhance
5. **Global rules**: Be sure to follow all rules in CLAUDE.md

---

## Goal

Convert the PNG design (Home.png) into a fully functional, production-ready Next.js 15 application that:

- Implements all 12 sections from the design (Header, Hero, Companies, Services, Benefits, Why Choose, Trust, CTA, Contact, Contact Info, Post-Setup Support, Footer)
- Achieves 95+ Lighthouse performance score
- Is fully responsive (mobile-first approach)
- Implements SEO best practices (metadata, Open Graph, JSON-LD)
- Uses MUI Box for all layouts (no Grid, no absolute positioning)
- Follows modern Next.js App Router architecture with Server Components
- Maintains accessibility standards (WCAG 2.1 AA)

## Why

- **Business Value**: Professional landing page for Saudi Arabia business setup services, critical for lead generation and investor conversion
- **User Impact**: Fast, accessible, SEO-optimized experience that converts visitors into clients
- **Technical Foundation**: Establishes scalable architecture for future feature additions
- **Performance**: High Lighthouse scores improve search rankings and user experience

## What

### User-Visible Behavior

1. **Responsive Navigation**: Header with logo, navigation links, and CTA button that adapts to mobile
2. **Hero Section**: Full-width hero with background image, headline, subheadline, and two CTA buttons
3. **Company Logos**: Horizontal scrolling/display of partner company logos
4. **Service Cards**: 2x2 grid of service cards with icons, titles, and descriptions
5. **Benefits Section**: Two-column layout with benefits list and image collage
6. **Investment Benefits**: 2x3 grid of benefit cards explaining why choose Saudi Arabia
7. **Trust Indicators**: 2x2 grid of trust cards with icons and descriptions
8. **CTA Section**: Two-column layout with text content and image
9. **Contact Form**: Functional contact form with Name, Email, Message fields
10. **Contact Information**: Three cards with contact details (email, phone, address)
11. **Post-Setup Support**: 2x3 grid of support service cards
12. **Footer**: Multi-column footer with logo, navigation, services, solutions, and social links

### Technical Requirements

- Next.js 15 (latest) with App Router
- TypeScript with strict mode
- Material UI (MUI) v5/v6 with theme customization
- MUI Box for all layouts (NO Grid, NO absolute positioning)
- Server Components by default, Client Components only when needed
- Next/Image for all images with proper optimization
- Dynamic imports and code splitting for performance
- Semantic HTML5 elements for accessibility
- SEO metadata (title, description, Open Graph, Twitter Cards, JSON-LD)
- Responsive breakpoints: mobile (320px+), tablet (768px+), desktop (1024px+)

### Success Criteria

- [ ] All 12 sections from design implemented and visually matching
- [ ] Lighthouse Performance score ≥ 95
- [ ] Lighthouse Accessibility score ≥ 95
- [ ] Lighthouse SEO score = 100
- [ ] Fully responsive on mobile (320px), tablet (768px), desktop (1920px)
- [ ] All images optimized with Next/Image
- [ ] No console errors or warnings
- [ ] TypeScript strict mode with no errors
- [ ] All interactive elements keyboard accessible
- [ ] Contact form functional (can be mock submission for now)
- [ ] All text readable and contrast ratios meet WCAG AA standards

## All Needed Context

### Documentation & References

```yaml
# MUST READ - Include these in your context window

- url: https://nextjs.org/docs/app
  why: App Router architecture, Server Components, routing patterns

- url: https://nextjs.org/docs/app/api-reference/components/image
  why: Next/Image optimization, sizing, priority loading

- url: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
  why: SEO metadata generation, Open Graph, Twitter Cards

- url: https://mui.com/material-ui/getting-started/installation/
  why: MUI installation and setup with Next.js

- url: https://mui.com/material-ui/react-box/
  why: Box component API, flexbox patterns, responsive props

- url: https://mui.com/material-ui/customization/theming/
  why: Theme customization, color palette, typography

- url: https://mui.com/material-ui/customization/breakpoints/
  why: Responsive breakpoints, mobile-first approach

- url: https://nextjs.org/docs/app/building-your-application/optimizing/fonts
  why: Font optimization with next/font

- url: https://nextjs.org/docs/app/building-your-application/optimizing/lazy-loading
  why: Dynamic imports, code splitting, Suspense

- url: https://schema.org/docs/gs.html
  why: JSON-LD structured data format

- url: https://www.w3.org/WAI/WCAG21/quickref/
  why: Accessibility guidelines, ARIA attributes, semantic HTML
```

### Current Codebase tree

```bash
.
├── Home.png
├── INITIAL.md
└── PRPs/
    └── templates/
        └── prp_base.md
```

### Desired Codebase tree with files to be added and responsibility of file

```bash
.
├── app/
│   ├── layout.tsx                    # Root layout with MUI ThemeProvider, metadata
│   ├── page.tsx                      # Home page (Server Component)
│   ├── globals.css                   # Global styles, MUI CSS baseline
│   └── metadata.ts                   # SEO metadata configuration
├── components/
│   ├── layout/
│   │   ├── Header.tsx                # Header with logo, nav, CTA button
│   │   └── Footer.tsx                # Footer with multi-column content
│   ├── sections/
│   │   ├── HeroSection.tsx           # Hero with background, headline, CTAs
│   │   ├── CompaniesSection.tsx      # Company logos display
│   │   ├── ServicesSection.tsx       # Core services 2x2 grid
│   │   ├── BenefitsSection.tsx       # Premium residency benefits
│   │   ├── WhyChooseSection.tsx      # Investment benefits 2x3 grid
│   │   ├── TrustSection.tsx          # Trust indicators 2x2 grid
│   │   ├── CTASection.tsx            # Call-to-action with image
│   │   ├── ContactSection.tsx        # Contact form and info
│   │   └── PostSetupSection.tsx      # Post-setup support 2x3 grid
│   ├── ui/
│   │   ├── ServiceCard.tsx           # Reusable service card component
│   │   ├── BenefitCard.tsx           # Reusable benefit card component
│   │   ├── TrustCard.tsx             # Reusable trust card component
│   │   ├── ContactForm.tsx           # Contact form component
│   │   └── ContactInfoCard.tsx       # Contact info card component
│   └── common/
│       ├── Logo.tsx                  # Logo component
│       └── Button.tsx                # Custom button component
├── hooks/
│   ├── useContactForm.ts             # Contact form state and validation
│   └── useResponsive.ts               # Responsive breakpoint hook
├── theme/
│   ├── index.ts                      # MUI theme configuration
│   └── palette.ts                    # Color palette (green, gold, teal)
├── lib/
│   └── utils.ts                      # Utility functions (cn, etc.)
├── public/
│   ├── images/                       # Optimized images directory
│   └── icons/                        # SVG icons
├── types/
│   └── index.ts                       # TypeScript type definitions
├── next.config.ts                    # Next.js configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Dependencies
├── .eslintrc.json                    # ESLint configuration
└── README.md                         # Project documentation
```

### Known Gotchas of our codebase & Library Quirks

```typescript
// CRITICAL: MUI with Next.js App Router requires special setup
// - MUI components that use hooks MUST be Client Components ("use client")
// - ThemeProvider must wrap the app in layout.tsx
// - CSS injection order matters - use MUI's CSSBaseline

// CRITICAL: Next.js 15 App Router patterns
// - Server Components are default (no "use client" needed)
// - Client Components must be explicitly marked with "use client"
// - Metadata must be exported from layout.tsx or page.tsx
// - Dynamic imports use next/dynamic, not React.lazy

// CRITICAL: MUI Box layout constraints
// - NO Grid component - use Box with flexbox
// - NO absolute positioning - use flexbox/grid CSS
// - Use sx prop for responsive styles
// - Breakpoints: xs (0px), sm (600px), md (900px), lg (1200px), xl (1536px)

// CRITICAL: Next/Image optimization
// - Must specify width and height for static images
// - Use priority={true} for above-the-fold images
// - Use fill prop with relative parent for responsive images
// - Always provide alt text for accessibility

// CRITICAL: Performance optimization
// - Lazy load below-the-fold components with dynamic imports
// - Use Suspense boundaries for loading states
// - Minimize Client Components to reduce bundle size
// - Use Server Components for static content

// CRITICAL: SEO and metadata
// - generateMetadata function must be async
// - Open Graph images should be 1200x630px
// - JSON-LD must be valid JSON (use dangerouslySetInnerHTML carefully)
// - Canonical URLs should be absolute

// CRITICAL: TypeScript strict mode
// - All props must be typed
// - No implicit any
// - Use proper MUI component types (BoxProps, etc.)
```

## Implementation Blueprint

### Data models and structure

```typescript
// types/index.ts
export interface Service {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Benefit {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface CompanyLogo {
  id: string;
  name: string;
  logo: string;
  alt: string;
}
```

### list of tasks to be completed to fullfill the PRP in the order they should be completed

```yaml
Task 1: Project Setup & Configuration
  CREATE package.json:
    - Add Next.js 15, React 19, TypeScript, MUI dependencies
    - Add dev dependencies: ESLint, @types/node, @types/react
    - Scripts: dev, build, start, lint, type-check

  CREATE tsconfig.json:
    - Extend Next.js TypeScript config
    - Enable strict mode
    - Set paths for @/ imports

  CREATE next.config.ts:
    - Configure image domains if needed
    - Enable experimental features if required
    - Optimize bundle analyzer (optional)

  CREATE .eslintrc.json:
    - Extend Next.js ESLint config
    - Add TypeScript rules

Task 2: MUI Theme Setup
  CREATE theme/index.ts:
    - Define MUI theme with custom palette (green, gold, teal)
    - Configure typography (font families, sizes)
    - Set breakpoints for responsive design
    - Export theme object

  CREATE theme/palette.ts:
    - Define primary (green), secondary (gold), accent (teal) colors
    - Set light/dark variants
    - Export palette configuration

Task 3: Root Layout & Global Styles
  CREATE app/layout.tsx:
    - Wrap app with MUI ThemeProvider
    - Add CSSBaseline for MUI styles
    - Set up font optimization with next/font
    - Export metadata (title, description)
    - Add structured data (JSON-LD) for Organization

  CREATE app/globals.css:
    - Import MUI styles
    - Add custom CSS variables if needed
    - Reset styles for consistency

  CREATE app/metadata.ts:
    - Define SEO metadata constants
    - Open Graph configuration
    - Twitter Cards configuration

Task 4: Utility Components
  CREATE components/common/Logo.tsx:
    - Logo component with Image or SVG
    - Responsive sizing
    - Link to home

  CREATE components/common/Button.tsx:
    - Custom button wrapper
    - Variants: primary (green), secondary (gold), outline
    - Responsive sizing
    - Accessibility (aria-label, keyboard navigation)

  CREATE lib/utils.ts:
    - Utility functions (cn for className merging)
    - Type helpers

Task 5: Header Component
  CREATE components/layout/Header.tsx:
    - Server Component (default)
    - Box layout with flexbox (no Grid)
    - Logo on left
    - Navigation links in center
    - CTA button on right
    - Mobile: hamburger menu (Client Component for interactivity)
    - Sticky positioning with Box

Task 6: Hero Section
  CREATE components/sections/HeroSection.tsx:
    - Server Component
    - Full-width Box with background image (Next/Image or CSS)
    - Centered content with Box flexbox
    - Headline and subheadline
    - Two CTA buttons (gold and green)
    - Responsive text sizing

Task 7: Companies Section
  CREATE components/sections/CompaniesSection.tsx:
    - Server Component
    - Box layout for horizontal logo display
    - Map over company logos
    - Responsive: scroll on mobile, grid on desktop
    - Use Next/Image for logos

Task 8: Service Cards & Services Section
  CREATE components/ui/ServiceCard.tsx:
    - Client Component (if interactive)
    - Box layout with border, padding
    - Icon, title, description
    - Hover effects

  CREATE components/sections/ServicesSection.tsx:
    - Server Component
    - Box layout with flexbox for 2x2 grid
    - Responsive: 1 column mobile, 2 columns desktop
    - Map over services data
    - Use ServiceCard component

Task 9: Benefits Section
  CREATE components/sections/BenefitsSection.tsx:
    - Server Component
    - Two-column Box layout
    - Left: Benefits list with checkmark icons
    - Right: Image collage (6 images in grid)
    - Responsive: stack on mobile

Task 10: Why Choose Section
  CREATE components/ui/BenefitCard.tsx:
    - Reusable benefit card component
    - Icon, title, description
    - Box layout

  CREATE components/sections/WhyChooseSection.tsx:
    - Server Component
    - Box layout with flexbox for 2x3 grid
    - Responsive: 1 column mobile, 2 columns tablet, 3 columns desktop
    - Map over benefits data

Task 11: Trust Section
  CREATE components/ui/TrustCard.tsx:
    - Reusable trust card component
    - Icon, title, description
    - Box layout

  CREATE components/sections/TrustSection.tsx:
    - Server Component
    - Box layout with flexbox for 2x2 grid
    - Map over trust indicators

Task 12: CTA Section
  CREATE components/sections/CTASection.tsx:
    - Server Component
    - Two-column Box layout
    - Left: Text content, benefits list, CTA button
    - Right: Image (Next/Image)
    - Responsive: stack on mobile

Task 13: Contact Section
  CREATE hooks/useContactForm.ts:
    - Form state management
    - Validation logic
    - Submit handler (mock for now)

  CREATE components/ui/ContactForm.tsx:
    - Client Component ("use client")
    - Form with Name, Email, Message fields
    - Use useContactForm hook
    - Error handling and validation
    - Submit button

  CREATE components/ui/ContactInfoCard.tsx:
    - Contact info card (email, phone, address)
    - Icon and text
    - Box layout

  CREATE components/sections/ContactSection.tsx:
    - Server Component
    - Two-column Box layout
    - Left: Text content, assistance list
    - Right: ContactForm component
    - ContactInfoCard components below

Task 14: Post-Setup Support Section
  CREATE components/sections/PostSetupSection.tsx:
    - Server Component
    - Box layout with flexbox for 2x3 grid
    - Map over support services
    - Each card has icon, title, service list with checkmarks

Task 15: Footer Component
  CREATE components/layout/Footer.tsx:
    - Server Component
    - Multi-column Box layout
    - Logo and tagline
    - Navigation links
    - Service categories
    - Solutions list
    - Social media icons
    - Copyright and legal links
    - Responsive: stack on mobile

Task 16: Home Page Assembly
  CREATE app/page.tsx:
    - Server Component
    - Import all section components
    - Arrange in order: Header, Hero, Companies, Services, Benefits, Why Choose, Trust, CTA, Contact, Post-Setup, Footer
    - Wrap sections in semantic HTML (main, section)
    - Add proper spacing with Box

Task 17: SEO & Metadata
  MODIFY app/layout.tsx:
    - Add generateMetadata function
    - Open Graph metadata
    - Twitter Card metadata
    - Canonical URL

  MODIFY app/page.tsx:
    - Add page-specific metadata if needed
    - Add JSON-LD structured data for LocalBusiness/Service

Task 18: Performance Optimization
  MODIFY all section components:
    - Use dynamic imports for below-the-fold sections
    - Wrap in Suspense boundaries
    - Add loading states

  MODIFY all images:
    - Use Next/Image with proper sizing
    - Add priority={true} for above-the-fold images
    - Optimize alt text

  CREATE hooks/useResponsive.ts:
    - Hook for responsive breakpoints
    - Use MUI useMediaQuery

Task 19: Accessibility Enhancements
  MODIFY all components:
    - Add semantic HTML (header, main, section, footer, nav)
    - Add ARIA labels where needed
    - Ensure keyboard navigation
    - Check color contrast ratios
    - Add focus indicators

Task 20: Responsive Design Polish
  TEST all breakpoints:
    - Mobile (320px, 375px, 414px)
    - Tablet (768px, 1024px)
    - Desktop (1280px, 1920px)
    - Adjust Box flexbox layouts
    - Adjust font sizes
    - Adjust spacing

Task 21: TypeScript & Linting
  RUN type-check:
    - Fix all TypeScript errors
    - Ensure strict mode compliance

  RUN lint:
    - Fix all ESLint errors
    - Follow Next.js and React best practices

Task 22: Final Testing & Validation
  TEST Lighthouse:
    - Performance ≥ 95
    - Accessibility ≥ 95
    - SEO = 100
    - Best Practices ≥ 95

  TEST functionality:
    - All links work
    - Contact form validation
    - Responsive layouts
    - Image loading
```

### Per task pseudocode as needed added to each task

```typescript
// Task 3: Root Layout
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

// PATTERN: MUI ThemeProvider must wrap entire app
// GOTCHA: CssBaseline resets browser defaults - place after ThemeProvider
// CRITICAL: Use next/font for font optimization

// Task 5: Header Component
// components/layout/Header.tsx
export default function Header() {
  return (
    <Box component="header" sx={{ display: 'flex', ... }}>
      <Box sx={{ flex: 1 }}> {/* Logo */}
        <Logo />
      </Box>
      <Box sx={{ display: 'flex', gap: 2 }}> {/* Nav */}
        {/* Navigation links */}
      </Box>
      <Box> {/* CTA */}
        <Button>Get Started</Button>
      </Box>
    </Box>
  );
}

// PATTERN: Use Box with flexbox, NOT Grid
// GOTCHA: Box component="header" for semantic HTML
// CRITICAL: Mobile menu requires Client Component for state

// Task 6: Hero Section
// components/sections/HeroSection.tsx
export default function HeroSection() {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // Background image via CSS, not absolute positioning
      }}
    >
      <Box sx={{ textAlign: 'center', zIndex: 1 }}>
        <Typography variant="h1">Headline</Typography>
        <Typography variant="h2">Subheadline</Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="primary">Start Your Business</Button>
          <Button variant="secondary">Book a Consultation</Button>
        </Box>
      </Box>
    </Box>
  );
}

// PATTERN: Use Box with flexbox for centering, NOT absolute positioning
// GOTCHA: Background image via Box sx prop or Next/Image with fill
// CRITICAL: Ensure text contrast meets WCAG AA

// Task 8: Services Section
// components/sections/ServicesSection.tsx
export default function ServicesSection() {
  const services = [...]; // Service data

  return (
    <Box component="section" sx={{ py: 8 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2 }}>
        <Typography variant="h2" align="center">Services</Typography>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            flexWrap: 'wrap',
            gap: 3,
            mt: 4,
          }}
        >
          {services.map((service) => (
            <Box key={service.id} sx={{ flex: { xs: '1 1 100%', md: '1 1 calc(50% - 12px)' } }}>
              <ServiceCard {...service} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

// PATTERN: Use Box flexbox with flexWrap for grid-like layouts
// GOTCHA: Calculate flex-basis accounting for gap spacing
// CRITICAL: Mobile-first: xs (mobile) first, then md (desktop)

// Task 13: Contact Form
// hooks/useContactForm.ts
export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});

  const validate = () => {
    // Validation logic
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Submit logic (mock for now)
    }
  };

  return { formData, setFormData, errors, handleSubmit };
}

// PATTERN: Custom hook for form state management
// GOTCHA: Client Component required for hooks
// CRITICAL: Validate on submit, show errors clearly

// Task 18: Performance Optimization
// app/page.tsx
import dynamic from 'next/dynamic';

const PostSetupSection = dynamic(() => import('@/components/sections/PostSetupSection'), {
  loading: () => <Box>Loading...</Box>,
});

// PATTERN: Dynamic import for below-the-fold components
// GOTCHA: Must provide loading component
// CRITICAL: Only lazy load components below the fold
```

### Integration Points

```yaml
DEPENDENCIES:
  - package.json:
    - next: "^15.0.0"
    - react: "^19.0.0"
    - react-dom: "^19.0.0"
    - @mui/material: "^6.0.0"
    - @mui/icons-material: "^6.0.0"
    - typescript: "^5.0.0"
    - @types/react: "^19.0.0"
    - @types/node: "^20.0.0"

CONFIGURATION:
  - next.config.ts:
    - images: { domains: [] } (if using external images)
    - experimental features if needed

THEME:
  - theme/index.ts:
    - Custom color palette matching design (green primary, gold secondary)
    - Typography configuration
    - Breakpoint overrides

IMAGES:
  - public/images/:
    - hero-background.jpg (optimized)
    - company-logos/*.png (optimized)
    - section-images/*.jpg (optimized)
    - All images should be WebP format for best performance
```

## Validation Loop

### Level 1: Syntax & Style

```bash
# Run these FIRST - fix any errors before proceeding
npm run type-check        # TypeScript type checking
npm run lint              # ESLint checking

# Expected: No errors. If errors, READ the error and fix.
```

### Level 2: Build & Runtime

```bash
# Build the application
npm run build

# Expected: Build succeeds with no errors
# Check for:
# - TypeScript errors
# - Missing imports
# - Image optimization warnings

# Start development server
npm run dev

# Expected: Application runs on http://localhost:3000
# Check browser console for errors
```

### Level 3: Component Testing

```typescript
// Example test structure (if testing framework is added)
// components/__tests__/Header.test.tsx
import { render, screen } from '@testing-library/react';
import Header from '../layout/Header';

describe('Header', () => {
  it('renders logo and navigation', () => {
    render(<Header />);
    expect(screen.getByAltText('Logo')).toBeInTheDocument();
    expect(screen.getByText('Home')).toBeInTheDocument();
  });

  it('renders CTA button', () => {
    render(<Header />);
    expect(screen.getByText('Get Started')).toBeInTheDocument();
  });
});
```

```bash
# Run tests (if testing framework is configured)
npm test

# Expected: All tests pass
```

### Level 4: Performance & SEO Validation

```bash
# Run Lighthouse audit
# Use Chrome DevTools Lighthouse tab or:
npx lighthouse http://localhost:3000 --view

# Expected scores:
# - Performance: ≥ 95
# - Accessibility: ≥ 95
# - SEO: 100
# - Best Practices: ≥ 95

# Check for:
# - Image optimization
# - Code splitting
# - Font loading
# - Metadata presence
```

### Level 5: Responsive Design Testing

```bash
# Manual testing required:
# 1. Open http://localhost:3000 in Chrome DevTools
# 2. Test breakpoints:
#    - Mobile: 320px, 375px, 414px
#    - Tablet: 768px, 1024px
#    - Desktop: 1280px, 1920px
# 3. Verify:
#    - No horizontal scrolling
#    - Text is readable
#    - Images scale properly
#    - Navigation works on mobile
#    - Forms are usable on mobile
```

## Final validation Checklist

- [ ] All TypeScript errors resolved: `npm run type-check`
- [ ] All ESLint errors resolved: `npm run lint`
- [ ] Build succeeds: `npm run build`
- [ ] Application runs without console errors: `npm run dev`
- [ ] All 12 sections implemented and match design
- [ ] Lighthouse Performance ≥ 95
- [ ] Lighthouse Accessibility ≥ 95
- [ ] Lighthouse SEO = 100
- [ ] Responsive on all breakpoints (mobile, tablet, desktop)
- [ ] All images use Next/Image with proper optimization
- [ ] Contact form validates input correctly
- [ ] All links are functional
- [ ] Semantic HTML used throughout (header, main, section, footer)
- [ ] ARIA labels added where needed
- [ ] Keyboard navigation works for all interactive elements
- [ ] Color contrast meets WCAG AA standards
- [ ] Metadata and Open Graph tags present
- [ ] JSON-LD structured data valid
- [ ] No MUI Grid or absolute positioning used
- [ ] All layouts use MUI Box with flexbox

---

## Anti-Patterns to Avoid

- ❌ Don't use MUI Grid component - use Box with flexbox
- ❌ Don't use absolute positioning - use flexbox for layout
- ❌ Don't create Client Components unnecessarily - use Server Components by default
- ❌ Don't skip image optimization - always use Next/Image
- ❌ Don't ignore TypeScript errors - fix them immediately
- ❌ Don't hardcode colors - use theme palette
- ❌ Don't skip accessibility - add ARIA labels and semantic HTML
- ❌ Don't load all components eagerly - use dynamic imports for below-the-fold
- ❌ Don't forget mobile-first - design for mobile first, then enhance for desktop
- ❌ Don't skip SEO - implement all metadata and structured data

---

## Confidence Level

**Score: 9/10**

**Reasoning:**

- Comprehensive requirements and design description provided
- Clear technical constraints (MUI Box, no Grid, Server Components)
- Well-documented Next.js and MUI patterns
- Detailed task breakdown with pseudocode
- Validation gates are executable
- Potential challenges: Image optimization details, exact color matching from PNG, contact form backend integration (can be mocked)

**Areas that may need iteration:**

- Exact color values from PNG (may need design tool extraction)
- Image assets optimization (may need manual optimization)
- Contact form backend integration (can start with mock)
