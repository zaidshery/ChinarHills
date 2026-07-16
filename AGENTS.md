# AGENTS.md - Chinar Hills Real Estate Website + CMS

## 1. Project Core Profile

Project Name: Chinar Hills  
Project Type: Premium Real Estate / Residential Township Website + Admin CMS  
Project Area: 105.5 Acres  
Location: Main Bypass Road, near Sage University, Nihalpur Mundi, Kasturba Gram, Indore, Madhya Pradesh 452020, India  
Primary Goal: Build a premium public-facing real estate website and secure admin CMS for lead generation, plot enquiry management, gallery management, construction updates, and website content control.

## 2. Brand Positioning

Chinar Hills is a premium residential township brand.

The website should feel:
- Premium
- Refined
- Trustworthy
- Natural
- Modern
- Aspirational
- Family-friendly
- Real-estate focused
- Clean and conversion-focused

Core brand message:
Premium Living. Timeless Values. Rooted in Nature.

Important:
- Always use 105.5 Acres as the final project size.
- Do not use 103 Acres anywhere.
- Do not mix old green-heavy branding with the new official navy/red/white/gold brand kit.
- The brand must feel premium, not loud or cheap.

## 3. Official Brand Colors

Use these official brand colors from the Chinar Hills brand kit.

### Primary Colors

Primary Navy: #021332
Chinar Red: #E64545  
White: #FFFFFF
Charcoal: #2D2E33

### Supporting Colors

Mist Grey: #D9D5CE  
Accent Gold: #C8A25A

### Usage Rules

Primary Navy:
- Main brand color
- Header text
- Buttons
- Footer background
- Major brand surfaces
- Navigation
- Admin UI primary color

Chinar Red:
- Logo leaf accent
- CTA highlights
- Active states
- Important labels
- Small attention accents only

White:
- Main website background
- Card surface
- Logo canvas
- Clean spacing color

Charcoal:
- Body text
- Dark cards
- Footer text
- Admin dashboard dark text

Mist Grey:
- Borders
- Subtle background sections
- Dividers
- Form borders
- Secondary UI surfaces

Accent Gold:
- Luxury dividers
- Premium icons
- Section ornaments
- Card highlights
- Button borders
- Hover details

Do not overuse gold. Use it as a premium accent only.

## 4. Typography System

Use the typography style from the brand kit.

### Headings

Font: Cormorant Garamond  
Style: Elegant, premium, serif  
Use for:
- Hero headline
- Section titles
- Page headings
- Brochure-style headings

Suggested CSS:
- font-family: "Cormorant Garamond", serif
- font-weight: 500 or 600
- letter-spacing: 0.04em for large headings
- color: #021332

### Body Text

Font: Montserrat  
Style: Modern, readable, professional  
Use for:
- Paragraphs
- Navigation
- Forms
- Cards
- FAQ
- Admin dashboard

Suggested CSS:
- font-family: "Montserrat", sans-serif
- font-weight: 400
- line-height: 1.7
- color: #2D2E33

### Accent / UI Text

Font: Montserrat SemiBold  
Use for:
- Buttons
- Labels
- CTA text
- Form labels
- Navigation active state
- Admin table headings

Suggested CSS:
- font-family: "Montserrat", sans-serif
- font-weight: 600
- letter-spacing: 0.04em
- text-transform: uppercase only where premium UI requires it

## 5. Logo Usage System

The Chinar Hills logo uses:
- Primary Navy Chinar leaf
- Red Chinar leaf
- Roofline/home motif
- Premium serif-style wordmark
- Primary Navy "CHINAR"
- Red "HILLS"

### Official Logo Variants Needed

Use these logo variants across the website:

1. Full Horizontal Logo
   - Use in desktop header
   - Use in letterhead/brochure
   - Minimum digital width: 160px

2. Compact Horizontal Logo
   - Use in sticky navbar
   - Use in tablet header

3. Icon-left Small Navbar Logo
   - Use in mobile header
   - Must remain readable at small sizes

4. Centered Footer Logo
   - Use in footer
   - Can be larger and more decorative

5. Wordmark Only
   - Use only when the icon is already visible nearby

6. Icon Mark Only
   - Use for favicon, app icon, loading screen, social DP

### Minimum Size

Horizontal logo minimum width: 160px  
Icon-only minimum size: 32px  
Favicon source size: 512px x 512px  
App icon source size: 1024px x 1024px  
Social profile icon size: 1080px x 1080px

### Safe Space

Maintain clear space around the logo equal to the height/width of the small house-window icon or a consistent "x" unit.

Do not place text, buttons, borders, or other elements too close to the logo.

### Background Control

Allowed:
- Full color logo on White #FFFFFF
- White logo on Primary Navy #021332
- Navy logo on Mist Grey #D9D5CE
- Icon-only version on white, Mist Grey, or navy

Not allowed:
- Do not stretch the logo.
- Do not rotate the logo.
- Do not change official colors.
- Do not add shadows, glow, 3D effects, or extra outlines unless already present in the official exported asset.
- Do not place the logo on noisy images without a clean background panel.

## 6. Graphic Elements

Use these brand kit elements consistently:

1. Divider Line
   - Thin gold line
   - Used between sections and titles

2. Diamond Ornament
   - Small gold ornament
   - Used sparingly in premium sections

3. Roofline Motif
   - Can be used in hero, footer, section dividers, loading screen

4. Leaf-vein Pattern
   - Very subtle background texture
   - Use with low opacity on white or subtle Mist Grey background

5. Gold Icon Line Style
   - Use for amenities and trust icons
   - Icons should feel premium and thin-lined

## 7. Brand Voice

Chinar Hills voice should be:

- Refined
- Trustworthy
- Natural
- Modern
- Aspirational

Avoid:
- Cheap property-selling language
- Too much urgency
- Fake claims
- Overcrowded text
- Unverified numbers
- Overpromising luxury if not confirmed

Preferred tone examples:
- "Premium township living on Indore Bypass."
- "A refined address rooted in nature."
- "105.5 acres of thoughtfully planned residential living."
- "Book a site visit and experience Chinar Hills in person."
- "Premium living. Timeless values."

## 8. Recommended Tech Stack

Use this stack:

Frontend:
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion

Forms:
- React Hook Form
- Zod validation

Database:
- PostgreSQL
- Prisma ORM

Authentication:
- NextAuth/Auth.js or Clerk
- Admin-only protected routes

Admin Tables:
- TanStack Table

Storage:
- DigitalOcean Spaces for all uploaded media and downloadable files

Deployment:
- GitHub for source code
- Vercel or DigitalOcean App Platform for frontend deployment
- DigitalOcean Spaces for media storage
- DigitalOcean Managed PostgreSQL or other PostgreSQL provider for production database

## 9. DigitalOcean Storage Rules

Use DigitalOcean Spaces for:

- Gallery images
- Construction progress images
- Brochure PDF
- Logo files
- Website hero images
- Admin-uploaded files
- Future project documents

Do not store uploaded CMS files permanently inside the local `/public` folder.

Use `/public` only for:
- Static fallback logo
- Static favicon
- Placeholder images
- Icons required at build time

### DigitalOcean Spaces Folder Structure

Use this structure inside the Spaces bucket:

```text
chinar-hills/
  brand/
    logo/
    favicon/
    social/
  website/
    hero/
    gallery/
    amenities/
    location/
  cms/
    construction-updates/
    brochure/
    documents/
  uploads/
    leads/
    admin/
```

### Environment Variables Required

Use environment variables only. Never hardcode secrets.

Required variables:

```env
DATABASE_URL=

NEXTAUTH_SECRET=
NEXTAUTH_URL=

DIGITALOCEAN_SPACES_ENDPOINT=
DIGITALOCEAN_SPACES_REGION=
DIGITALOCEAN_SPACES_BUCKET=
DIGITALOCEAN_SPACES_ACCESS_KEY=
DIGITALOCEAN_SPACES_SECRET_KEY=
DIGITALOCEAN_SPACES_CDN_URL=

NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_CONTACT_PHONE=
```

### Upload Rules

- Validate file type before upload.
- Allow images: jpg, jpeg, png, webp.
- Allow brochure/document files: pdf only.
- Compress or optimize large images before display.
- Use `next/image` for frontend image rendering.
- Store only file URL/key in database, not raw file data.
- Admin uploads should return a secure public CDN URL or controlled object key.

## 10. Public Website Pages

Build these public pages:

1. Home
2. About Chinar Hills
3. Plots / Plot Options
4. Amenities
5. Gallery
6. Location Advantage
7. Contact / Enquiry
8. Thank You
9. Privacy Policy
10. Terms / Disclaimer

## 11. Home Page Structure

The homepage must include:

### 1. Header

- Full horizontal logo on desktop
- Compact logo on tablet
- Icon-left logo or icon-only version on mobile
- Navigation:
  - Home
  - About Us
  - Projects / Plots
  - Amenities
  - Gallery
  - Contact
- CTA button:
  - Enquire
  - Book Site Visit
  - WhatsApp Brochure

Header style:
- White background
- Thin Mist Grey or Gold border
- Primary Navy navigation
- Red active state
- Premium spacing
- Sticky header optional

### 2. Hero Section

Hero copy direction:

Headline:
Premium Green Township on Indore Bypass

Alternative headline:
105.5 Acres of Premium Township Living

Subheadline:
Residential plots near Sage University, Indore, designed for refined living, natural surroundings, and long-term value.

Hero highlights:
- 105.5 Acres Township
- Near Sage University
- Main Bypass Road, Indore
- Residential Plots
- Site Visit Available

CTA buttons:
- Book Site Visit
- WhatsApp Brochure

Design:
- Use premium real estate background
- Use white/navy/gold overlay
- No text inside image
- Use real HTML text for SEO
- Mobile-first layout

### 3. Project Highlights

Include cards for:
- 105.5 Acres Township
- Premium Residential Plots
- Indore Bypass Connectivity
- Nature-Inspired Living
- Planned Infrastructure
- Site Visit Assistance

### 4. Plot Options

Include plot size cards.

Current plot sizes:
- 1000 sq.ft
- 1500 sq.ft
- 1800 sq.ft

Use these three plot-size options consistently across the public UI, enquiry forms, validation, database-backed workflows, admin CMS, seed data, filters, and exports. Availability, inventory, and pricing remain subject to client confirmation.

Each plot card should include:
- Plot size
- Short benefit
- Enquire CTA
- WhatsApp CTA

### 5. Amenities

Use these as website sections only if confirmed by client or marked as editable CMS content:

- Clubhouse
- Garden / Park
- Wide Roads
- Street Lights
- Security / CCTV
- Temple
- Community Hall
- Walking / Jogging Track
- Daily Needs / Shopping
- Green Open Spaces

Do not make false claims. If not confirmed, mark content as "to be confirmed".

### 6. Gallery Preview

Show:
- Site photos
- Lifestyle images
- Construction progress
- Township visuals

Images must be loaded from DigitalOcean Spaces or static fallback placeholders.

### 7. Location Advantage

Include:
- Main Bypass Road
- Near Sage University
- Indore connectivity
- Google Map embed
- Address block

Do not add exact distances unless verified by client.

### 8. Lead Capture

Form fields:
- Name
- Phone
- Email optional
- Plot size interest
- Preferred site visit date optional
- Message optional

Submission:
- Save to database
- Default status: NEW
- Source: WEBSITE_HOME
- Redirect to Thank You page

### 9. FAQ

Suggested FAQs:
- Where is Chinar Hills located?
- What is the project size?
- What plot sizes are available?
- How can I book a site visit?
- Is brochure available on WhatsApp?
- Who should I contact for price details?

### 10. Footer

Footer must include:
- Centered or horizontal logo
- Address
- Contact phone placeholder
- WhatsApp CTA
- Quick links
- Legal disclaimer
- Brand line: Premium Living. Timeless Values.

## 12. Admin CMS Requirements

Admin dashboard must support:

### 1. Lead Management

Features:
- View all leads
- Search by name
- Search by phone
- Filter by status
- Filter by source
- Sort by date
- View lead detail
- Update status
- Add admin notes
- Export CSV

Lead statuses:
- NEW
- CONTACTED
- SITE_VISIT_BOOKED
- FOLLOW_UP
- CONVERTED
- LOST

### 2. Plot Management

Fields:
- Plot number
- Block / sector
- Size in sq.ft
- Facing optional
- Price optional
- Status
- Notes
- Last updated

Plot statuses:
- AVAILABLE
- HOLD
- BOOKED
- SOLD

Admin should be able to:
- Add plot
- Edit plot
- Change status
- Filter by block
- Filter by status
- Search plot number

### 3. Gallery Management

Admin should be able to:
- Upload image to DigitalOcean Spaces
- Add title
- Add alt text
- Select category
- Publish/unpublish
- Reorder images

Categories:
- Site Photos
- Construction Progress
- Amenities
- Location
- Lifestyle

### 4. Construction Updates

Fields:
- Title
- Description
- Image URL / uploaded image
- Date
- Category
- Published status

### 5. Amenities Management

Fields:
- Title
- Description
- Icon
- Sort order
- Published status

### 6. FAQ Management

Fields:
- Question
- Answer
- Sort order
- Published status

### 7. Site Settings

CMS should control:
- Hero headline
- Hero subheadline
- Contact phone
- WhatsApp number
- Brochure URL
- Address
- Google Maps embed URL
- Social links
- SEO title
- SEO description

## 13. Prisma Database Models

Use Prisma with PostgreSQL.

Required models:
- User
- Lead
- Plot
- GalleryImage
- ConstructionUpdate
- Amenity
- FAQ
- SiteSetting

Required enums:
- UserRole
- LeadStatus
- PlotStatus
- GalleryCategory
- ConstructionCategory
- SettingType

Add indexes for:
- Lead phone
- Lead status
- Lead source
- Lead createdAt
- Plot status
- Plot block
- Plot sizeSqFt
- Gallery category
- Published status

## 14. Suggested Folder Structure

Use this structure:

```text
src/
  app/
    page.tsx
    about/
    plots/
    amenities/
    gallery/
    location/
    contact/
    thank-you/
    privacy-policy/
    terms/
    admin/
      login/
      dashboard/
      leads/
      plots/
      gallery/
      construction/
      settings/
  components/
    layout/
      Header.tsx
      Footer.tsx
      MobileNav.tsx
    home/
      Hero.tsx
      ProjectHighlights.tsx
      PlotOptions.tsx
      AmenitiesPreview.tsx
      GalleryPreview.tsx
      LocationAdvantage.tsx
      LeadCTA.tsx
      FAQPreview.tsx
    forms/
      LeadForm.tsx
      ContactForm.tsx
    admin/
      AdminSidebar.tsx
      AdminHeader.tsx
      LeadsTable.tsx
      PlotsTable.tsx
      GalleryManager.tsx
      SettingsForm.tsx
    brand/
      Logo.tsx
      BrandDivider.tsx
      Ornament.tsx
    ui/
  lib/
    prisma.ts
    utils.ts
    auth.ts
    storage/
      digitalocean.ts
    validators/
      lead.ts
      plot.ts
      gallery.ts
      settings.ts
  server/
    actions/
      leads.ts
      plots.ts
      gallery.ts
      construction.ts
      settings.ts
  data/
    site-content.ts
  styles/
    globals.css

prisma/
  schema.prisma
  seed.ts
  migrations/

public/
  images/
    brand/
      logo/
      favicon/
    placeholders/
    icons/
```

## 15. UI Design Rules

Overall UI direction:
- White background
- Navy typography
- Red accent for brand emphasis
- Gold for premium dividers and icons
- Clean card-based layout
- Large whitespace
- High readability
- Premium serif headings
- Modern sans-serif body

Buttons:
- Primary button: Primary Navy background, white text
- Secondary button: White background, Primary Navy text, gold border
- WhatsApp button: can use green only for WhatsApp CTA, but do not make it part of core brand palette
- Important CTA accent can use Chinar Red

Cards:
- White background
- Subtle border using Mist Grey
- Gold hover line
- Soft shadow only
- Rounded corners but not overly playful

Admin Dashboard:
- Clean, functional, premium
- Use Primary Navy as primary admin color
- Use Red only for warnings/destructive actions
- Use Gold minimally
- Data tables must be readable and fast

## 16. SEO Requirements

Target SEO direction:
- Chinar Hills Indore
- Premium township in Indore
- Residential plots near Sage University
- Plots on Indore Bypass
- Residential plots in Indore
- Township near Indore Bypass

Every public page needs:
- SEO title
- Meta description
- Open Graph title
- Open Graph image
- Canonical placeholder
- Proper headings
- Image alt text

Add:
- sitemap.xml
- robots.txt
- JSON-LD local business / real estate schema
- Google Analytics placeholder
- Meta Pixel placeholder optional

## 17. Security Rules

- Protect all `/admin` routes.
- Use authentication for admin dashboard.
- Do not expose admin APIs publicly.
- Validate all form data using Zod.
- Sanitize user inputs.
- Never commit `.env`.
- Never hardcode secrets.
- Use server-side checks for admin permissions.
- Add rate limiting or spam protection for lead forms if possible.
- Use environment variables for DigitalOcean credentials.

## 18. Development Rules

- Use TypeScript strictly.
- Use Next.js App Router.
- Keep components modular.
- Use reusable layout components.
- Use server actions or API routes consistently.
- Validate all forms with Zod.
- Use Prisma for database access.
- Use DigitalOcean Spaces for uploaded media.
- Use `next/image` wherever possible.
- Avoid duplicate hardcoded content.
- Store common content in `src/data/site-content.ts` or CMS settings.
- Keep all pages mobile-first.
- Keep changes small and reviewable.
- Run checks before finishing each task.

## 19. Client Data Still Required

Mark these as pending until confirmed:

- Final contact phone number
- Final WhatsApp number
- Final brochure PDF
- Final price details
- Final availability, inventory, and pricing for the 1000, 1500, and 1800 sq.ft plot sizes
- Final amenities list
- Final RERA/legal details if applicable
- Final gallery images
- Final map embed
- Final business/legal entity name
- Final privacy policy and disclaimer content

Never invent legal or pricing details.

## 20. Done Criteria For Every Codex Task

Before finishing any task, Codex must:

1. Run TypeScript check.
2. Run lint.
3. Run build.
4. Check mobile responsiveness.
5. Explain changed files.
6. Mention assumptions.
7. Mention pending client data.
8. Confirm 105.5 Acres is used consistently.
9. Confirm official brand colors are used.
10. Confirm no secrets are committed.
11. Keep the diff reviewable.

## 21. Codex Working Style

Codex must not build the entire website in one step.

Work phase by phase:

1. Audit and implementation plan
2. Project setup
3. Design system
4. Homepage
5. Database schema
6. Lead capture
7. Admin authentication
8. Admin dashboard
9. Inner public pages
10. DigitalOcean upload integration
11. SEO and analytics
12. Deployment preparation

For every phase:
- First explain the plan.
- Then make changes.
- Then run checks.
- Then summarize changed files.
- Then wait for approval before next phase.
