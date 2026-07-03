export const brandColors = {
  chinarBlue: "#0E3F86",
  chinarRed: "#E64545",
  softCream: "#F7F2EA",
  charcoal: "#2D2E33",
  mistGrey: "#D9D5CE",
  accentGold: "#C8A25A",
} as const;

export const typography = {
  heading: "Cormorant Garamond",
  body: "Montserrat",
} as const;

export const siteContent = {
  name: "Chinar Hills",
  projectArea: "105.5 Acres",
  brandLine: "Premium Living. Timeless Values.",
  heroHeadline: "105.5 Acres of Premium Township Living",
  heroSubheadline:
    "Residential plots near Sage University, Indore, designed for refined living, natural surroundings, and long-term value.",
  location:
    "Main Bypass Road, near Sage University, Nihalpur Mundi, Kasturba Gram, Indore, Madhya Pradesh 452020, India",
  contactLabel: "Contact details pending confirmation",
  legalDisclaimer:
    "Project information is subject to final client confirmation. Pricing, legal details, approvals, and specifications will be added only after verification.",
  seoDescription:
    "Premium residential township on Indore Bypass near Sage University.",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Plots", href: "/plots" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
] as const;

export const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Plots", href: "/plots" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
] as const;

export const heroHighlights = [
  "105.5 Acres Township",
  "Near Sage University",
  "Main Bypass Road, Indore",
  "Residential Plots",
] as const;

export const projectHighlights = [
  {
    label: "Scale",
    title: "105.5 Acres Township",
    description:
      "The primary scale anchor for Chinar Hills, designed to feel open, composed, and township-led.",
  },
  {
    label: "Plots",
    title: "Premium Residential Plots",
    description:
      "Plot-led living planned for families seeking a refined address rooted in nature.",
  },
  {
    label: "Access",
    title: "Indore Bypass Connectivity",
    description:
      "Positioned on Main Bypass Road with convenient access toward Indore city routes.",
  },
  {
    label: "Nature",
    title: "Nature-Inspired Living",
    description:
      "A calm township direction with green open spaces and a premium residential feel.",
  },
  {
    label: "Planning",
    title: "Planned Infrastructure",
    description:
      "Infrastructure details will be confirmed as client-approved project data is finalized.",
  },
  {
    label: "Visit",
    title: "Site Visit Assistance",
    description:
      "A site visit flow is prepared for the next phase once contact details are confirmed.",
  },
] as const;

export const plotOptions = [
  {
    size: "1350 sq.ft",
    description:
      "Client-provided plot size for residential plot enquiries at Chinar Hills.",
    status: "Confirmed client-provided size",
  },
  {
    size: "1000 sq.ft",
    description:
      "Placeholder option retained for future CMS/client confirmation.",
    status: "To be confirmed",
  },
  {
    size: "1500 sq.ft",
    description:
      "Placeholder option retained for future CMS/client confirmation.",
    status: "To be confirmed",
  },
  {
    size: "1800 sq.ft",
    description:
      "Placeholder option retained for future CMS/client confirmation.",
    status: "To be confirmed",
  },
] as const;

// Amenities are preview-only until the client confirms the final approved list.
export const amenitiesPreview = [
  {
    title: "Garden / Park",
    description:
      "Green space preview for future confirmation in the final amenities list.",
  },
  {
    title: "Wide Roads",
    description:
      "Internal road details are pending final project confirmation.",
  },
  {
    title: "Street Lights",
    description:
      "Lighting details are shown as a planned amenity preview pending confirmation.",
  },
  {
    title: "Security / CCTV",
    description:
      "Security features are pending final client-approved specifications.",
  },
  {
    title: "Community Hall",
    description:
      "Community space preview pending confirmation from the client.",
  },
  {
    title: "Walking / Jogging Track",
    description:
      "Lifestyle amenity preview pending final township amenity confirmation.",
  },
] as const;

export const galleryPreview = [
  {
    category: "Site Photos",
    description: "Verified site imagery will be placed here after client approval.",
  },
  {
    category: "Construction Progress",
    description:
      "A prepared space for future progress visuals and verified updates.",
  },
  {
    category: "Amenities",
    description: "Amenity visuals will appear here after the final list is confirmed.",
  },
  {
    category: "Location",
    description:
      "Location and approach visuals will be added after verified assets are available.",
  },
] as const;

export const locationAdvantages = [
  "Main Bypass Road",
  "Near Sage University",
  "Indore connectivity",
  "Address details available for enquiry",
] as const;

export const faqPreview = [
  {
    question: "Where is Chinar Hills located?",
    answer:
      "Chinar Hills is located on Main Bypass Road, near Sage University, Nihalpur Mundi, Kasturba Gram, Indore, Madhya Pradesh 452020, India.",
  },
  {
    question: "What is the project size?",
    answer: "The final project size is 105.5 Acres.",
  },
  {
    question: "What plot size is available?",
    answer:
      "The confirmed client-provided plot size is 1350 sq.ft. Other sizes are pending client confirmation.",
  },
  {
    question: "How can I book a site visit?",
    answer:
      "The site visit CTA is prepared. Final contact and booking details are pending client confirmation.",
  },
  {
    question: "Can I get the brochure on WhatsApp?",
    answer:
      "The WhatsApp brochure CTA is prepared. Final WhatsApp number and brochure PDF are pending client confirmation.",
  },
] as const;

export const pendingClientData = [
  "Final contact phone number",
  "Final WhatsApp number",
  "Final brochure PDF",
  "Final price details",
  "Final plot sizes apart from 1350 sq.ft",
  "Final amenities list",
  "Final RERA/legal details if applicable",
  "Final gallery images",
  "Final map embed",
  "Final business/legal entity name",
  "Final privacy policy and disclaimer content",
] as const;
