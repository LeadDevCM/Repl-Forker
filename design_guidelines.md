# Design Guidelines for SxsWorld

## Design Approach
**Selected Approach:** Hybrid (Reference-based with design system foundation)

**Primary References:** Discord (community feel) + Notion (clean organization) + Linear (refined aesthetics)

**Key Principles:**
- Immersive, modern interface with depth
- Community-focused with social elements
- Clean information architecture
- Engaging without overwhelming

## Typography

**Font Families:**
- Primary: Inter (headings, UI elements)
- Secondary: System UI stack (body text, forms)

**Scale:**
- Hero/Display: text-5xl to text-7xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Subsections: text-xl to text-2xl, font-medium
- Body: text-base to text-lg, font-normal
- Small/Meta: text-sm, font-normal

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing: p-2, gap-2
- Component spacing: p-4, p-6, gap-4
- Section padding: py-12, py-16, py-20
- Large gaps: gap-8, gap-12

**Container Strategy:**
- Max-width: max-w-7xl for content sections
- Full-width sections with inner containers
- Responsive: px-4 (mobile) to px-8 (desktop)

## Component Library

### Navigation
- Sticky top navigation with backdrop blur
- Logo left, main nav center, user actions right
- Mobile: Hamburger menu with slide-in drawer
- Include notification bell, user avatar dropdown

### Hero Section
- Full-width, 85vh height
- Large hero image with gradient overlay
- Centered headline (text-6xl) + subheadline (text-xl)
- Dual CTAs with blurred button backgrounds (primary + secondary)
- Floating cards/stats overlay on image for social proof

### Content Sections
**Feature Grid:**
- 3-column layout (lg:grid-cols-3, md:grid-cols-2, grid-cols-1)
- Cards with icons, bold titles, descriptions
- Subtle hover lift effect (hover:translate-y-[-4px])

**Community Showcase:**
- Masonry-style user content grid
- Avatar + username + content preview cards
- Staggered layout for visual interest

**Stats/Social Proof:**
- 4-column metric display (grid-cols-4)
- Large numbers (text-4xl, font-bold)
- Descriptive labels below

**Testimonials:**
- 2-column card grid
- User photo, quote, name, role structure
- Subtle border or shadow treatment

### Forms & Inputs
- Rounded corners (rounded-lg)
- Clear labels above inputs
- Placeholder text for guidance
- Form groups with consistent spacing (space-y-4)
- Large touch targets (h-12 for inputs, py-3 px-6 for buttons)

### Footer
- Multi-column layout (4 columns on desktop, stack on mobile)
- Logo + description, Quick Links, Resources, Social/Newsletter
- Social icons, newsletter signup form
- Bottom bar with copyright and legal links

## Images

**Hero Image:**
- Large, high-quality hero image showing community/platform in action
- Placement: Full-width background behind hero content
- Treatment: Subtle gradient overlay (dark to transparent) for text readability

**Feature Images:**
- Product screenshots or illustration assets in feature cards
- Placement: Within feature section cards, alternating left/right
- Style: Rounded corners (rounded-xl), subtle shadow

**Community/User Content:**
- User avatars throughout (rounded-full, various sizes)
- Sample content cards in showcase section
- Placement: Grid/masonry layout in dedicated section

**Decorative Elements:**
- Abstract background patterns/shapes in secondary sections
- Subtle, non-distracting geometric elements

## Animations

**Minimal Approach - Use Sparingly:**
- Scroll-triggered fade-ins for section entries
- Card hover states (subtle lift transform)
- Button hover scale (scale-105)
- Navigation menu transitions (slide/fade)
- NO complex scroll-jacking or excessive motion

## Page Structure

1. **Navigation** - Sticky header with blur
2. **Hero** - 85vh with image, headline, dual CTAs, floating stats
3. **Features** - 3-column grid showcasing key capabilities
4. **Community Showcase** - Masonry user content grid
5. **Stats/Metrics** - 4-column impressive numbers
6. **Testimonials** - 2-column user quotes with photos
7. **Final CTA** - Bold call-to-action with supporting text
8. **Footer** - Comprehensive 4-column layout

**Total Sections:** 8 comprehensive, purposeful sections

All buttons on images use backdrop-blur-md with semi-transparent backgrounds for readability.