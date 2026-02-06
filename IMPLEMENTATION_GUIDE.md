# Island Creations - Full Implementation Guide

## Project Overview

Build a complete business website for **Island Creations**, a coastal landscaping company serving Florida's Gulf Coast. The site must have strong local SEO, professional design, and be production-ready for Vercel deployment.

**Service Areas**: Bradenton, Sarasota, Anna Maria Island, Longboat Key, Coquina Beach, Siesta Key, Holmes Beach, Lakewood Ranch, Palmetto, Lido Key

---

## Tech Stack

| Category | Package(s) |
|---|---|
| Framework | Next.js 15 (App Router), TypeScript, React 19 |
| Styling | Tailwind CSS v4, shadcn/ui, tw-animate-css |
| Animations | framer-motion |
| Icons | lucide-react |
| Forms | react-hook-form + zod + @hookform/resolvers |
| Email | resend + @react-email/components |
| Images | Cloudinary + next-cloudinary |
| Gallery | react-masonry-css + yet-another-react-lightbox |
| Blog/MDX | next-mdx-remote + gray-matter + reading-time |
| SEO | Built-in Next.js metadata, sitemap.ts, robots.ts, schema-dts |
| Analytics | @vercel/analytics + @vercel/speed-insights |
| Dev | eslint, prettier, prettier-plugin-tailwindcss |

---

## Design Direction

### Aesthetic: Coastal Luxury meets Natural Organic

This is NOT a generic business site. It should feel like a high-end coastal resort brochure brought to life digitally. Think Restoration Hardware meets tropical paradise.

### Color Palette (CSS Variables)

```css
:root {
  /* Primary - Deep ocean teal */
  --color-primary: #0C4A4E;
  --color-primary-light: #1A6B70;
  --color-primary-dark: #083538;

  /* Secondary - Warm sand */
  --color-secondary: #D4A853;
  --color-secondary-light: #E8C97A;
  --color-secondary-dark: #B8923E;

  /* Accent - Coral/sunset */
  --color-accent: #E07A5F;
  --color-accent-light: #F2A48D;
  --color-accent-dark: #C4614A;

  /* Neutrals - Warm sandy tones, not cold grays */
  --color-sand-50: #FDFBF7;
  --color-sand-100: #F7F3EB;
  --color-sand-200: #EDE5D8;
  --color-sand-300: #DDD2BF;
  --color-sand-400: #C4B69E;
  --color-sand-500: #A89A7E;
  --color-sand-600: #8A7D64;
  --color-sand-700: #6B604D;
  --color-sand-800: #4D4538;
  --color-sand-900: #2E2A22;

  /* Greens - Tropical foliage */
  --color-palm: #2D5A27;
  --color-palm-light: #4A8A42;
  --color-sea-green: #3B8A7A;

  /* Background */
  --color-bg: #FDFBF7;
  --color-bg-alt: #F7F3EB;
}
```

### Typography

- **Display/Headings**: Use a serif with personality. Recommendation: `DM Serif Display` or `Playfair Display` loaded via `next/font/google`
- **Body**: Clean, readable sans-serif. Recommendation: `DM Sans` or `Source Sans 3`
- **Accent/Nav**: Can use a condensed or slightly different weight of the body font

### Design Principles

1. **Generous whitespace** - Let content breathe, especially between sections
2. **Full-bleed hero images** - Dramatic coastal photography as section backgrounds
3. **Subtle texture** - Light sand/grain texture on light backgrounds for warmth
4. **Organic shapes** - Use subtle wave/curve SVG dividers between sections instead of hard lines
5. **Parallax-lite** - Subtle background movement on scroll for hero sections
6. **Card elevation** - Soft, warm shadows (not cold gray ones)
7. **Hover states** - Image zoom on gallery cards, color transitions on buttons, underline animations on links
8. **Mobile-first** - Floating phone button on mobile, hamburger nav with full-screen overlay

---

## Directory Structure

```
src/
├── app/
│   ├── layout.tsx              # Root: fonts, nav, footer, analytics
│   ├── page.tsx                # Home
│   ├── globals.css             # Tailwind + brand tokens
│   ├── sitemap.ts              # Dynamic sitemap
│   ├── robots.ts
│   ├── not-found.tsx
│   ├── about/page.tsx
│   ├── services/
│   │   ├── page.tsx            # Services overview
│   │   └── [slug]/page.tsx     # Individual service
│   ├── gallery/page.tsx
│   ├── contact/page.tsx
│   ├── areas/
│   │   ├── page.tsx            # Service areas overview
│   │   └── [slug]/page.tsx     # Per-location SEO pages
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/page.tsx     # Blog post
│   └── api/contact/route.ts    # Fallback API route
├── components/
│   ├── ui/                     # shadcn/ui primitives
│   ├── layout/                 # header, footer, mobile-nav, cta-banner
│   ├── sections/               # hero, services-preview, areas-served, testimonials
│   ├── forms/                  # contact-form, inline-cta-form
│   ├── gallery/                # gallery-grid, gallery-lightbox, gallery-filter
│   ├── blog/                   # blog-card, blog-post-layout
│   ├── seo/                    # json-ld, local-business-schema, breadcrumbs, faq-schema
│   └── shared/                 # phone-button, google-map, section-heading, wave-divider
├── data/
│   ├── services.ts
│   ├── locations.ts
│   ├── gallery-items.ts
│   ├── testimonials.ts
│   └── navigation.ts
├── content/blog/               # MDX blog posts
├── actions/contact.ts          # Server Action
├── emails/                     # React Email templates
├── lib/
│   ├── constants.ts
│   ├── metadata.ts
│   ├── utils.ts
│   └── cloudinary.ts
└── types/
    └── index.ts
```

---

## Business Data (lib/constants.ts)

```typescript
export const BUSINESS = {
  name: "Island Creations",
  tagline: "Coastal Landscaping & Design",
  phone: "(941) 932-6867",
  phoneHref: "tel:+19419326867",
  email: "info@islandcreationslandscaping.com",
  address: {
    street: "5634 Timber Lake Dr",
    city: "Sarasota",
    state: "FL",
    zip: "34243",
    full: "5634 Timber Lake Dr, Sarasota, FL 34243",
  },
  hours: {
    weekdays: "7:00 AM - 6:00 PM",
    saturday: "8:00 AM - 4:00 PM",
    sunday: "Closed",
  },
  social: {
    facebook: "https://facebook.com/islandcreationslandscaping",
    instagram: "https://instagram.com/islandcreationsfl",
    google: "https://g.page/island-creations-landscaping",
  },
  url: "https://islandcreationslandscaping.com",
  foundedYear: 2015,
  license: "Licensed & Insured",
  serviceRadius: "30 miles",
} as const;
```

---

## Page-by-Page Specifications

### Home Page (`/`)

**Sections in order:**

1. **Hero**
   - Full-viewport-height background image (coastal landscape, lush tropical garden)
   - Overlay gradient (dark at bottom for text legibility)
   - H1: "Coastal Landscaping That Transforms Your Outdoor Living"
   - Subtitle: "Serving Sarasota, Bradenton, Anna Maria Island & Florida's Gulf Coast"
   - Two CTA buttons: "Get a Free Quote" (links to /contact) and "View Our Work" (links to /gallery)
   - Scroll-down indicator arrow at bottom

2. **Services Preview** (6-card grid)
   - Section heading: "What We Do"
   - 6 cards showing top services with icon, title, short description, and link
   - Cards should have hover lift effect with shadow
   - "View All Services" button at bottom

3. **Why Choose Us / Trust Signals**
   - 4 columns: "10+ Years Experience", "Licensed & Insured", "Coastal Specialists", "Free Estimates"
   - Each with an icon and short paragraph
   - Background: slightly different tone (use --color-bg-alt)

4. **Gallery Preview**
   - Section heading: "Our Recent Work"
   - 6 images in a grid (3x2 on desktop, 2x3 on tablet, 1x6 on mobile)
   - Images should have hover zoom effect
   - "View Full Gallery" button

5. **Areas Served**
   - Section heading: "Serving Florida's Gulf Coast"
   - Left side: interactive map or static styled map showing service areas
   - Right side: list of locations as links to /areas/[slug] pages
   - Each location shows name and a brief tagline

6. **Testimonials**
   - Carousel/slider with customer reviews
   - Each card: quote text, customer name, location, star rating
   - Auto-play with pause on hover
   - Subtle background pattern

7. **Blog Preview**
   - Section heading: "From Our Blog"
   - 3 latest blog post cards (image, title, excerpt, date, read time)
   - "Read More Articles" link

8. **CTA Banner**
   - Full-width section with background image (overlay)
   - "Ready to Transform Your Outdoor Space?"
   - Phone number and "Get a Free Quote" button
   - This component should be reusable on other pages

---

### About Page (`/about`)

- Hero banner with team/work photo
- H1: "About Island Creations"
- Company story section (founding, mission, passion for coastal landscapes)
- Team section (owner photo and bio, key team members)
- Certifications & partnerships
- "Our Approach" section explaining their process
- CTA banner at bottom

**About Content:**
Island Creations was founded with a passion for transforming Florida's coastal properties into stunning outdoor living spaces. Based in Sarasota, the company specializes in landscapes that thrive in the unique Gulf Coast environment - salt air, sandy soil, intense sun, and hurricane seasons. They combine tropical aesthetics with practical, low-maintenance design, using native and salt-tolerant plants. Their team understands the specific challenges of barrier island properties, waterfront homes, and HOA communities throughout the region.

---

### Services Overview (`/services`)

- Hero banner
- H1: "Our Landscaping Services"
- Grid of 10 service cards (image, title, short description, link to individual page)
- CTA banner at bottom

### Individual Service Page (`/services/[slug]`)

- Hero with service-specific image
- H1: "[Service Name]" (with breadcrumbs above)
- Detailed description (3-4 paragraphs)
- "Our Process" - numbered steps
- FAQ accordion (3-5 questions per service)
- Related services sidebar or bottom section (3 cards)
- CTA with contact form shortcut

**10 Services with Content:**

#### 1. Landscape Design (`landscape-design`)
Full-service landscape architecture for residential and commercial properties. Custom plans integrating tropical and native Florida plants suited to coastal conditions. 3D renderings, plant selection, hardscape planning, drainage integration.

Process: Initial consultation → Site assessment → Concept design → 3D rendering → Revisions → Final plan → Installation

FAQ ideas:
- How long does the design process take?
- Do you work with existing landscapes or only new builds?
- Can you design for salt-exposed properties?

#### 2. Hardscaping (`hardscaping`)
Patios, walkways, retaining walls, outdoor kitchens, fire pits, and pool decks using materials that withstand Florida's coastal climate. Pavers, natural stone, travertine, and shell stone.

Process: Design consultation → Material selection → Site preparation → Base installation → Paver/stone laying → Sealing & finishing

FAQ ideas:
- What materials work best near salt water?
- How long does a paver patio last in Florida?
- Do you handle permits?

#### 3. Irrigation & Drainage (`irrigation-drainage`)
Smart irrigation systems, drip zones, rain sensors, and French drain systems designed for Florida's rainy season and sandy coastal soil. Water-efficient designs compliant with local water restrictions.

Process: Water audit → System design → Trenching & pipe installation → Head/emitter placement → Controller programming → Testing & adjustment

FAQ ideas:
- How do I comply with Sarasota County watering restrictions?
- What's the difference between drip and spray irrigation?
- Can you retrofit my existing system?

#### 4. Lawn Care & Maintenance (`lawn-care-maintenance`)
Ongoing lawn care programs: mowing, edging, fertilization, weed control, pest management, and seasonal treatments. St. Augustine, Zoysia, and Bermuda grass expertise for Gulf Coast conditions.

Process: Lawn assessment → Custom program design → Scheduled visits → Seasonal adjustments → Ongoing monitoring

FAQ ideas:
- How often should I mow in Florida summer?
- What grass type is best for my area?
- Do you offer one-time cleanups?

#### 5. Tree & Palm Service (`tree-palm-service`)
Palm trimming, tree pruning, removal, stump grinding, and hurricane preparation. Certified arborist consultations. Specializing in Sabal palms, Royal palms, Coconut palms, and live oaks.

Process: Tree assessment → Recommendation → Scheduling → Safety setup → Trimming/removal → Cleanup & haul-away

FAQ ideas:
- How often should palms be trimmed?
- Can you help prepare trees for hurricane season?
- Do you handle emergency storm damage?

#### 6. Tropical & Native Planting (`tropical-native-planting`)
Installation of Florida-friendly, salt-tolerant, and native plants. Bougainvillea, hibiscus, plumbago, coontie, sea grape, saw palmetto, and more. Designed for color year-round with minimal irrigation.

Process: Site & soil analysis → Plant palette selection → Layout design → Bed preparation → Planting → Mulching → Care instructions

FAQ ideas:
- What plants are best for beachfront properties?
- How do I create a Florida-friendly yard?
- Do native plants require less maintenance?

#### 7. Outdoor Lighting (`outdoor-lighting`)
Low-voltage LED landscape lighting for pathways, garden beds, architectural features, palm uplighting, and security. Energy-efficient designs that enhance your property after sunset.

Process: Night consultation → Lighting plan → Fixture selection → Wiring & transformer installation → Fixture placement → Programming & adjustment

FAQ ideas:
- Is LED landscape lighting expensive to run?
- Can lighting deter wildlife (iguanas, etc.)?
- Do you offer smart/app-controlled systems?

#### 8. Sod Installation (`sod-installation`)
Full lawn renovation and new sod installation. Site grading, soil amendment, and premium sod varieties suited to your specific sun/shade and salt exposure conditions.

Process: Site evaluation → Soil testing → Grade & prep → Soil amendment → Sod delivery → Installation → Initial watering program

FAQ ideas:
- How long before I can walk on new sod?
- What time of year is best to lay sod in Florida?
- How do I care for new sod?

#### 9. Commercial Landscaping (`commercial-landscaping`)
Full-service commercial landscape design, installation, and maintenance for HOAs, condominiums, resorts, restaurants, retail, and office parks throughout the Gulf Coast.

Process: Property assessment → Proposal & budget → Design approval → Phased installation → Maintenance contract → Ongoing management

FAQ ideas:
- Do you work with HOAs and property managers?
- Can you handle multi-property contracts?
- What's included in a commercial maintenance plan?

#### 10. Coastal Erosion Control (`coastal-erosion-control`)
Shoreline stabilization, living shorelines, native vegetation buffers, riprap, and seawall landscaping. Protect your waterfront property while maintaining natural beauty.

Process: Shoreline assessment → Permitting assistance → Erosion control plan → Native planting buffers → Riprap/structural install → Monitoring

FAQ ideas:
- What's a living shoreline?
- Do I need permits for erosion control?
- How can landscaping help prevent erosion?

---

### Gallery (`/gallery`)

- Hero banner
- H1: "Our Work"
- Filter buttons: All, Landscape Design, Hardscaping, Tropical Planting, Outdoor Lighting, Commercial, etc.
- Masonry grid layout using react-masonry-css
- Each image: hover overlay showing project title and category
- Click opens yet-another-react-lightbox with caption
- Use Cloudinary for images (next-cloudinary's CldImage component)
- Placeholder: use `/api/placeholder/[width]/[height]` or Cloudinary demo images until real photos are provided

**Gallery Data Structure:**
```typescript
interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: string; // matches service slug
  location: string; // city name
  cloudinaryId: string;
  width: number;
  height: number;
  featured: boolean;
}
```

Create 20-30 placeholder entries spanning all service categories and locations.

---

### Contact (`/contact`)

- H1: "Contact Us"
- Two-column layout:
  - Left: Contact form
  - Right: Direct contact info + Google Map embed

**Form Fields:**
- Name (required)
- Email (required, validated)
- Phone (optional, validated format)
- Service Interested In (dropdown of 10 services + "Other")
- City/Area (dropdown of service areas)
- Message (required, textarea)
- Submit button: "Send Message"

**Form Behavior:**
- Client-side validation with react-hook-form + zod
- Server Action in `src/actions/contact.ts`
- On submit: validate → send notification email to business via Resend → send confirmation to customer → show success message
- Error handling with user-friendly messages
- Loading state on submit button

**Zod Schema:**
```typescript
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional().refine(
    (val) => !val || /^[\d\s\-\(\)\+]{7,15}$/.test(val),
    "Please enter a valid phone number"
  ),
  service: z.string().min(1, "Please select a service"),
  city: z.string().min(1, "Please select your area"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
```

**Direct Contact Info Section:**
- Phone number (clickable)
- Email address (clickable)
- Address
- Business hours
- Social media links

**Google Map:**
- Embedded Google Map centered on business address
- Use an iframe embed (no API key needed for basic embed)

---

### Location Pages (`/areas/[slug]`) — Critical for Local SEO

Each location page MUST have genuinely unique content. No duplicate/templated text with just the city name swapped.

**Page Structure for Each Location:**

1. Hero with location-relevant image
2. H1: "Landscaping Services in [City], FL"
3. Breadcrumbs: Home > Service Areas > [City]
4. Area introduction (unique: geography, community character, soil/climate specifics)
5. Popular services for this area (3-4, with reasons specific to the location)
6. Landscaping challenges unique to this location
7. Plants that thrive in this area
8. Location-specific testimonial
9. FAQ accordion (3-5 location-specific questions)
10. Embedded Google Map centered on the city
11. CTA with location pre-filled in contact form link

**Location Data (data/locations.ts):**

Each location object should include:
```typescript
interface Location {
  slug: string;
  name: string;
  state: string;
  county: string;
  description: string; // 2-3 paragraph unique intro
  heroImage: string;
  coordinates: { lat: number; lng: number };
  popularServices: Array<{ slug: string; reason: string }>;
  challenges: string[]; // unique landscaping challenges
  recommendedPlants: Array<{ name: string; why: string }>;
  testimonial: { quote: string; author: string; rating: number };
  faqs: Array<{ question: string; answer: string }>;
  seoTitle: string;
  seoDescription: string;
}
```

#### Location Content:

**Bradenton** (`bradenton`)
- Manatee County seat, mix of historic downtown and newer developments
- Challenges: Clay-heavy soil in some areas, river flooding near Manatee River, older irrigation systems
- Popular services: Lawn care, landscape design, irrigation
- Plants: Sabal palms, firebush, muhly grass, Simpson's stopper

**Sarasota** (`sarasota`)
- Cultural hub, diverse neighborhoods from downtown condos to bayfront estates
- Challenges: Varying soil from sandy to shell-rich, strict city tree ordinances, intense summer heat
- Popular services: Full landscape design, hardscaping, outdoor lighting
- Plants: Royal palms, bougainvillea, plumbago, coontie, bird of paradise

**Anna Maria Island** (`anna-maria-island`)
- 7-mile barrier island, old Florida charm, strict building codes
- Challenges: Extreme salt exposure, sandy soil with poor nutrient retention, wind, strict island codes, limited equipment access
- Popular services: Tropical planting, coastal erosion control, palm service
- Plants: Sea grape, silver buttonwood, beach sunflower, dune sunflower, sea oats, coconut palms

**Longboat Key** (`longboat-key`)
- Upscale barrier island, luxury condos and estates, manicured HOA communities
- Challenges: Salt spray, HOA aesthetic requirements, waterfront erosion, irrigation restrictions
- Popular services: Commercial landscaping (HOAs), tropical planting, outdoor lighting, hardscaping
- Plants: Royal poinciana, frangipani, crotons, bromeliads, areca palms

**Siesta Key** (`siesta-key`)
- Famous quartz sand beaches, laid-back beach community, vacation rentals
- Challenges: Pure quartz sand (very low nutrients), salt exposure, tourist-area aesthetics, drainage in low areas
- Popular services: Tropical planting, sod installation, landscape design, irrigation
- Plants: Sea grape, cabbage palm, hibiscus, lantana, saw palmetto, dune sunflower

**Coquina Beach** (`coquina-beach`)
- Southern tip of Anna Maria Island, public beach area, residential mix
- Challenges: Severe salt exposure, storm surge vulnerability, sandy soil, wind
- Popular services: Coastal erosion control, native planting, palm service
- Plants: Sea oats, railroad vine, beach morning glory, cabbage palm, gumbo limbo

**Holmes Beach** (`holmes-beach`)
- Central Anna Maria Island, mix of residential and vacation rentals
- Challenges: Similar to AMI - salt, sand, limited access, vacation property maintenance needs
- Popular services: Lawn maintenance, tropical planting, outdoor lighting
- Plants: Thatch palms, firebush, coontie, muhly grass, Simpson's stopper

**Lakewood Ranch** (`lakewood-ranch`)
- Master-planned community, HOA-governed neighborhoods, golf courses
- Challenges: HOA compliance, Florida clay/sand mix soil, large lot maintenance, irrigation efficiency
- Popular services: Landscape design, lawn care, sod installation, commercial landscaping
- Plants: Live oaks, crape myrtle, viburnum, ornamental grasses, ligustrum

**Palmetto** (`palmetto`)
- Historic river town, growing suburban development, agricultural roots
- Challenges: River-adjacent flooding, older properties needing renovation, mixed soil conditions
- Popular services: Landscape renovation, irrigation, lawn care, tree service
- Plants: Sabal palms, beautyberry, firebush, coontie, Walter's viburnum

**Lido Key** (`lido-key`)
- Small barrier island between Sarasota and Longboat Key, upscale residential
- Challenges: Limited access, salt exposure, small lot landscaping, waterfront erosion
- Popular services: Tropical planting, hardscaping, outdoor lighting, erosion control
- Plants: Silver buttonwood, sea grape, frangipani, bougainvillea, areca palms

---

### Blog (`/blog` + `/blog/[slug]`)

**Blog Listing Page:**
- Hero banner
- H1: "Landscaping Tips & Insights"
- Grid of blog post cards (image, title, excerpt, date, read time, category tag)
- Pagination if many posts

**Blog Post Page:**
- Hero image
- Breadcrumbs: Home > Blog > [Post Title]
- H1: Post title
- Meta: date, read time, category
- MDX rendered content
- Author bio at bottom
- Related posts section
- CTA banner

**MDX Setup:**
- Blog posts stored in `src/content/blog/` as `.mdx` files
- Frontmatter: title, date, excerpt, image, category, author
- Use `gray-matter` for parsing, `reading-time` for read time, `next-mdx-remote` for rendering

**Initial Blog Posts (create as MDX files):**

#### Post 1: `salt-tolerant-plants-florida-gulf-coast.mdx`
**Title:** "15 Salt-Tolerant Plants That Thrive on Florida's Gulf Coast"
**Category:** Planting
**Content outline:**
- Intro: Why salt tolerance matters for coastal properties
- List 15 plants with descriptions: sea grape, silver buttonwood, coontie, saw palmetto, muhly grass, beach sunflower, dune sunflower, firebush, Simpson's stopper, sea oats, railroad vine, gumbo limbo, cabbage palm, hibiscus, plumbago
- Tips for establishing salt-tolerant gardens
- CTA: Contact for a coastal planting consultation

#### Post 2: `hurricane-proof-landscape-sarasota.mdx`
**Title:** "How to Hurricane-Proof Your Sarasota Landscape"
**Category:** Tips
**Content outline:**
- Intro: Hurricane season realities in Southwest Florida
- Choosing wind-resistant trees (avoid shallow-rooted species)
- Proper pruning and maintenance schedule
- Securing hardscape and outdoor furniture
- Drainage preparation
- Post-storm recovery tips
- CTA: Schedule a hurricane prep assessment

#### Post 3: `best-time-landscaping-sarasota-florida.mdx`
**Title:** "The Best Time of Year to Landscape in Sarasota, Florida"
**Category:** Planning
**Content outline:**
- Intro: Florida's unique growing calendar
- Season-by-season breakdown
- Fall (Oct-Nov): ideal for planting, cooler temps
- Winter (Dec-Feb): great for hardscaping, mild weather
- Spring (Mar-May): last chance before rainy season
- Summer (Jun-Sep): maintenance focus, rainy season challenges
- CTA: Start planning your project

#### Post 4: `native-plants-barrier-islands-florida.mdx`
**Title:** "Native Plants for Florida's Barrier Islands: Anna Maria, Longboat & Siesta Key"
**Category:** Planting
**Content outline:**
- Why native plants matter for barrier islands
- Environmental benefits (wildlife, erosion, water conservation)
- Top picks for each island environment
- Dune zone, transition zone, interior planting
- Working with island building codes
- CTA: Design a native landscape

---

## SEO Implementation

### Metadata (Every Page)

Every page must export metadata via `generateMetadata()` or static `metadata` object:

```typescript
// Example for a service page
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);
  return {
    title: `${service.name} | Island Creations | Sarasota FL`,
    description: service.seoDescription,
    alternates: {
      canonical: `${BUSINESS.url}/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.name} - Island Creations`,
      description: service.seoDescription,
      url: `${BUSINESS.url}/services/${service.slug}`,
      siteName: BUSINESS.name,
      images: [{ url: service.ogImage, width: 1200, height: 630 }],
      locale: "en_US",
      type: "website",
    },
  };
}
```

### JSON-LD Schemas (components/seo/)

Create reusable JSON-LD components:

**LocalBusiness** (home, contact, area pages):
```json
{
  "@context": "https://schema.org",
  "@type": "LandscapingBusiness",
  "name": "Island Creations",
  "url": "https://islandcreationslandscaping.com",
  "telephone": "(941) 932-6867",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "5634 Timber Lake Dr",
    "addressLocality": "Sarasota",
    "addressRegion": "FL",
    "postalCode": "34243"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 27.3361, "longitude": -82.5307 },
  "areaServed": [...locations],
  "openingHours": ["Mo-Fr 07:00-18:00", "Sa 08:00-16:00"],
  "priceRange": "$$"
}
```

**Service** (service pages):
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Landscape Design",
  "provider": { "@type": "LandscapingBusiness", "name": "Island Creations" },
  "areaServed": { "@type": "City", "name": "Sarasota" }
}
```

**FAQPage** (service + area pages with FAQs)

**BreadcrumbList** (all interior pages)

**BlogPosting** (blog post pages)

**WebSite** (home page, with SearchAction)

### sitemap.ts

```typescript
// src/app/sitemap.ts
import { MetadataRoute } from "next";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
// also import blog post slugs

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://islandcreationslandscaping.com";

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gallery`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/areas`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
  ];

  const servicePages = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const areaPages = locations.map((l) => ({
    url: `${baseUrl}/areas/${l.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Add blog post pages similarly

  return [...staticPages, ...servicePages, ...areaPages];
}
```

### robots.ts

```typescript
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://islandcreationslandscaping.com/sitemap.xml",
  };
}
```

---

## Server Action & Email (Backend)

### Contact Server Action (`src/actions/contact.ts`)

```typescript
"use server";

import { Resend } from "resend";
import { z } from "zod";
import { contactSchema } from "@/lib/schemas";
import { ContactNotification } from "@/emails/contact-notification";
import { ContactConfirmation } from "@/emails/contact-confirmation";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitContact(formData: z.infer<typeof contactSchema>) {
  const parsed = contactSchema.safeParse(formData);
  if (!parsed.success) {
    return { success: false, error: "Invalid form data" };
  }

  try {
    // Send notification to business
    await resend.emails.send({
      from: "Island Creations <noreply@islandcreationslandscaping.com>",
      to: "info@islandcreationslandscaping.com",
      subject: `New Contact: ${parsed.data.name} - ${parsed.data.service}`,
      react: ContactNotification({ data: parsed.data }),
    });

    // Send confirmation to customer
    await resend.emails.send({
      from: "Island Creations <noreply@islandcreationslandscaping.com>",
      to: parsed.data.email,
      subject: "We received your message - Island Creations",
      react: ContactConfirmation({ name: parsed.data.name }),
    });

    return { success: true };
  } catch {
    return { success: false, error: "Failed to send message. Please call us directly." };
  }
}
```

### API Route Fallback (`src/app/api/contact/route.ts`)

Same logic as Server Action but as a POST endpoint for non-JS fallback.

### React Email Templates (`src/emails/`)

Create two templates using @react-email/components:
1. **contact-notification.tsx** - Sent to business with all form details
2. **contact-confirmation.tsx** - Sent to customer confirming receipt

---

## Component Specifications

### Header (`components/layout/header.tsx`)

- Sticky on scroll with backdrop blur and shadow
- Logo (text-based "Island Creations" or SVG) on left
- Navigation links: Services, Gallery, Areas, Blog, About, Contact
- Phone CTA button on right: "(941) 932-6867"
- Mobile: hamburger icon → full-screen overlay nav using shadcn Sheet
- Active link highlighting based on current route

### Footer (`components/layout/footer.tsx`)

- 4-column layout:
  1. Logo + tagline + brief description
  2. Quick Links (nav items)
  3. Services (links to service pages)
  4. Contact info (address, phone, email, hours)
- Social media icons row
- Bottom bar: copyright, privacy policy link, accessibility statement
- Background: dark (--color-primary-dark or --color-sand-900)

### Wave Divider (`components/shared/wave-divider.tsx`)

SVG wave shape used between sections. Accept props for color, flip direction, height.

### Section Heading (`components/shared/section-heading.tsx`)

Reusable section title with optional subtitle, eyebrow text, and centered/left alignment option.

### Phone Button (`components/shared/phone-button.tsx`)

Floating phone button (fixed position, bottom-right on mobile). Shows phone icon + number, links to tel: href.

### CTA Banner (`components/layout/cta-banner.tsx`)

Full-width section with background image, overlay, heading, subtext, phone number, and CTA button. Reusable across pages.

---

## Animations (framer-motion)

Use framer-motion for:
- **Scroll reveal**: Sections fade-in and slide-up when entering viewport (use `whileInView`)
- **Staggered children**: Card grids animate in one-by-one with stagger delay
- **Hero text**: Fade in with slight upward movement on page load
- **Page transitions**: Subtle fade between route changes (optional, can use layout animations)
- **Hover effects**: Scale and shadow on cards
- **Counter animation**: For stats/numbers in "Why Choose Us" section

Create a reusable `motion` wrapper component:

```typescript
// components/shared/animate-on-scroll.tsx
"use client";
import { motion } from "framer-motion";

export function AnimateOnScroll({ children, className, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

---

## Image Strategy

### Cloudinary Setup

- Environment variable: `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- Use `next-cloudinary`'s `CldImage` component for automatic optimization
- All gallery and hero images stored in Cloudinary
- Folder structure in Cloudinary: `island-creations/gallery/`, `island-creations/heroes/`, `island-creations/blog/`

### Placeholder Images

Until real photos are uploaded, use high-quality Unsplash/Pexels coastal landscape images as placeholders. Reference them via Cloudinary or use Next.js Image with remote patterns configured.

For development, you can use placeholder URLs. Configure `next.config.ts`:

```typescript
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};
```

---

## Environment Variables

```env
# .env.local
RESEND_API_KEY=re_xxxxxxxxxxxx
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_SITE_URL=https://islandcreationslandscaping.com
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY=optional-for-enhanced-maps
```

---

## Build Order (Step by Step)

### Phase 1: Foundation
1. Run `npx create-next-app@latest island-creations --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`
2. Install all dependencies (see npm install command below)
3. Initialize shadcn/ui: `npx shadcn@latest init`
4. Add shadcn components: `npx shadcn@latest add button card input textarea select accordion sheet navigation-menu badge separator`
5. Set up `globals.css` with brand color CSS variables and Tailwind config
6. Create `lib/constants.ts` with all business data
7. Create `lib/utils.ts` with cn() utility
8. Build Header component (sticky, responsive, mobile nav)
9. Build Footer component
10. Build root `layout.tsx` with fonts, header, footer

### Phase 2: Data & Core Pages
11. Create `data/services.ts` with all 10 services
12. Create `data/locations.ts` with all 10 locations
13. Create `data/testimonials.ts`
14. Create `data/navigation.ts`
15. Build shared components: section-heading, wave-divider, cta-banner, phone-button, animate-on-scroll
16. Build Home page with all sections
17. Build About page
18. Build Services overview page
19. Build individual service page template with dynamic routing

### Phase 3: Contact Form
20. Create Zod schema in `lib/schemas.ts`
21. Build contact form component with react-hook-form
22. Create Server Action in `actions/contact.ts`
23. Create React Email templates
24. Build Contact page layout with form + info + map
25. Create API route fallback

### Phase 4: Location Pages & SEO
26. Build Areas overview page
27. Build individual area page template
28. Create all JSON-LD schema components
29. Create `sitemap.ts` and `robots.ts`
30. Add `generateMetadata()` to every page
31. Add breadcrumbs component

### Phase 5: Gallery
32. Create `data/gallery-items.ts` with placeholder data
33. Build gallery filter component
34. Build masonry grid with react-masonry-css
35. Build lightbox integration
36. Build Gallery page

### Phase 6: Blog
37. Configure MDX support (next-mdx-remote + gray-matter)
38. Create blog utility functions (get posts, parse frontmatter)
39. Write 4 initial MDX blog posts
40. Build blog card component
41. Build blog listing page
42. Build blog post layout page

### Phase 7: Polish
43. Add framer-motion animations throughout
44. Build 404 page
45. Test all pages and navigation
46. Ensure `npm run build` passes with zero errors

---

## NPM Install Command

```bash
npm install framer-motion lucide-react react-hook-form @hookform/resolvers zod resend @react-email/components next-cloudinary react-masonry-css yet-another-react-lightbox next-mdx-remote gray-matter reading-time schema-dts @vercel/analytics @vercel/speed-insights tw-animate-css
```

Dev dependencies:
```bash
npm install -D prettier prettier-plugin-tailwindcss
```

---

## Verification Checklist

- [ ] `npm run build` completes with zero errors (all pages statically generated)
- [ ] `npm run dev` — every page loads and navigates correctly
- [ ] Contact form validates and shows success/error states
- [ ] Mobile nav works (hamburger → overlay)
- [ ] Floating phone button visible on mobile
- [ ] All service pages render with unique content
- [ ] All area/location pages render with unique content
- [ ] Gallery filter works, lightbox opens on image click
- [ ] Blog listing shows posts, individual posts render MDX
- [ ] `/sitemap.xml` lists all routes
- [ ] JSON-LD present on all pages (check with browser dev tools)
- [ ] Responsive: test at 375px, 768px, 1024px, 1440px widths
- [ ] Images use next/image or CldImage for optimization
- [ ] No console errors in browser dev tools
- [ ] Lighthouse scores 90+ on Performance, Accessibility, SEO, Best Practices
