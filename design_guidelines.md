# Design Guidelines: Indian Restaurant Landing Page

## Design Approach

**Reference-Based Strategy**: Drawing inspiration from Airbnb's visual warmth and card-based layouts, Uber Eats' food presentation, and Booking.com's trust-building elements. Creating an immersive, hospitality-focused experience that celebrates Indian cuisine through rich imagery and cultural authenticity.

## Layout & Spacing System

**Tailwind Spacing Primitives**: Use units of 4, 6, 8, 12, 16, and 20 for consistent rhythm
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: gap-6 to gap-12
- Container: max-w-7xl mx-auto px-4 md:px-6

## Typography Hierarchy

**Font System** (Google Fonts via CDN):
- **Display Font**: 'Playfair Display' - for hero headlines and section titles (serif elegance)
- **Body Font**: 'Inter' - for all content, navigation, and UI elements

**Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Titles: text-3xl md:text-4xl lg:text-5xl, font-bold
- Subsection Headers: text-2xl md:text-3xl, font-semibold
- Menu Item Names: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, leading-relaxed
- Captions/Metadata: text-sm, font-medium

## Core Sections & Components

### 1. Navigation
Sticky header with transparent-to-solid transition on scroll
- Logo (left), navigation links (center), "Order Now" CTA + phone number (right)
- Mobile: Hamburger menu with full-screen overlay
- Include: About, Menu, Gallery, Contact links

### 2. Hero Section (Full Viewport Impact)
**Height**: min-h-screen with flex centering
**Image Strategy**: Full-bleed background image showing vibrant Indian dish (biryani, curry platter, or tandoori spread)
- Overlay gradient for text readability
- Content centered with max-w-4xl
- Headline + subheadline + dual CTAs ("View Menu" primary, "Reserve Table" secondary)
- Buttons with backdrop-blur-md for glass-morphism effect
- Scroll indicator at bottom

### 3. Restaurant Story Section
**Layout**: Two-column grid (lg:grid-cols-2) with image-text pairing
- Left: Rectangular image of chef, kitchen, or restaurant interior (aspect-ratio-4/3)
- Right: Headline + 2-3 paragraphs about authenticity, family recipes, heritage
- Reverse column order on mobile for text-first

### 4. Featured Dishes Section
**Layout**: Three-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- 6-8 cards featuring signature dishes
- Each card: Large image (aspect-ratio-square), dish name, brief description (2 lines), spice level indicator
- Hover elevation effect (subtle lift)
- "Explore Full Menu" CTA button centered below grid

### 5. Full Menu Showcase
**Layout**: Category-based tabs or accordion structure
- Categories: Appetizers, Mains, Breads, Desserts, Beverages
- Within each: Two-column layout (md:grid-cols-2)
- Menu items display: Name, description, price, dietary icons (vegetarian/vegan/gluten-free)
- Visual separator lines between items
- Downloadable PDF menu link

### 6. Gallery Section
**Layout**: Asymmetric masonry grid using columns-2 md:columns-3 lg:columns-4
- 12-16 images showing: dishes, restaurant ambiance, cultural elements, dining experience
- Images of varying aspect ratios creating dynamic visual flow
- Rounded corners (rounded-lg)
- Hover opacity transition
- Optional lightbox functionality placeholder comment

### 7. Testimonials/Reviews
**Layout**: Three-column cards (grid-cols-1 md:grid-cols-3)
- 6 reviews total
- Each card: Star rating, quote, customer name, date
- Profile placeholder or initial circle
- Subtle border and padding

### 8. Location & Hours Section
**Layout**: Two-column split (lg:grid-cols-2)
- Left: Embedded Google Maps placeholder (aspect-ratio-video, rounded-lg)
- Right: 
  - Address with location icon
  - Operating hours (table format with days and times)
  - Phone number with call icon
  - Email with envelope icon
  - Social media links (Instagram, Facebook)
- Mobile: Stack vertically (map first)

### 9. Reservation/Contact Form
**Layout**: Centered max-w-2xl form
- Fields: Name, Phone, Email, Date, Time, Party Size, Special Requests
- Grid layout for compact fields (grid-cols-2 for name/phone pairs)
- Date and time pickers with calendar/clock icons
- Large "Request Reservation" submit button
- Alternative: "Call to book" with prominent phone display

### 10. Footer
**Layout**: Three-column grid (md:grid-cols-3) with divider
- Column 1: Restaurant logo, tagline, brief description
- Column 2: Quick links (About, Menu, Gallery, Contact, Careers)
- Column 3: Contact info, social media, newsletter signup
- Bottom bar: Copyright, Privacy Policy, Terms links

## Component Specifications

**Cards**: rounded-xl, shadow-md hover:shadow-xl transition, p-6
**Buttons**: 
- Primary: px-8 py-3 md:px-10 md:py-4, rounded-full, font-semibold
- Secondary: Similar sizing with border-2 treatment
**Icons**: Heroicons (outline for navigation, solid for features) - CDN link
**Forms**: rounded-lg inputs with focus:ring treatment, adequate padding (px-4 py-3)

## Images Specification

**Critical Images Needed**:
1. **Hero Image**: Vibrant overhead shot of Indian feast spread (biryani, naan, curries) - Full viewport width
2. **About Section**: Chef or restaurant interior warmth - Rectangular 1200x900px
3. **Featured Dishes** (6-8 images): Individual dishes beautifully plated - Square 800x800px each
4. **Gallery** (12-16 images): Mix of food close-ups, restaurant ambiance, cultural details - Various sizes
5. **Menu Items**: Optional smaller images per dish category - 400x400px

All images should convey warmth, authenticity, and appetite appeal with professional food photography standards.

## Interaction Patterns

- Smooth scroll behavior for anchor links
- Sticky navigation with background transition
- Card hover elevations (translateY slight lift)
- Gallery image hover zoom (scale-105 within overflow-hidden)
- Mobile menu slide-in animation
- Form validation states (success/error indicators)
- Minimize decorative animations - focus on functional transitions

## Accessibility

- Semantic HTML5 structure (nav, main, section, article, footer)
- Alt text for all food and ambiance images
- ARIA labels for icon-only buttons
- Form labels properly associated
- Keyboard navigation support
- Focus visible states for all interactive elements
- Sufficient color contrast (verified post-color implementation)

## Responsive Breakpoints

- Mobile-first approach
- Key breakpoints: md (768px), lg (1024px), xl (1280px)
- Hero: Scale typography and padding, maintain readability
- Grids: Single column mobile → 2-3 columns desktop
- Navigation: Hamburger mobile → horizontal desktop
- Images: Maintain aspect ratios, adjust sizes proportionally