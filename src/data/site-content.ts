export const brandColors = {
  primaryNavy: "#021332",
  chinarRed: "#E64545",
  white: "#FFFFFF",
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
  legalEntityLabel: "Business/legal entity details to be updated prior to launch",
  legalDisclaimer:
    "Project information is subject to final client confirmation. Pricing, legal details, approvals, and specifications will be added only after verification.",
  seoDescription:
    "Premium residential township on Indore Bypass near Sage University.",
} as const;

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
    imageSrc: "/images/chinar-hills/project-highlights/card-one-img.png",
    imageAlt: "Aerial top view of the 105.5-acre Chinar Hills township",
    description:
      "The primary scale anchor for Chinar Hills, designed to feel open, composed, and township-led.",
  },
  {
    label: "Plots",
    title: "Premium Residential Plots",
    imageSrc:
      "/images/chinar-hills/project-highlights/chinar-hills-aerial-1200x675.webp",
    imageAlt: "Aerial view of premium residential plots at Chinar Hills",
    description:
      "Plot-led living planned for families seeking a refined address rooted in nature.",
  },
  {
    label: "Access",
    title: "Indore Bypass Connectivity",
    imageSrc:
      "/images/chinar-hills/project-highlights/Chinar_Hills_Connectivity_1200x675.webp",
    imageAlt: "Map showing Chinar Hills connectivity to key Indore landmarks",
    description:
      "Positioned on Main Bypass Road with convenient access toward Indore city routes.",
  },
  {
    label: "Nature",
    title: "Nature-Inspired Living",
    imageSrc:
      "/images/chinar-hills/project-highlights/chinar-hills-nature-inspired-1200x675.webp",
    imageAlt: "Aerial view of Chinar Hills and its green landscaped surroundings",
    description:
      "A calm township direction with green open spaces and a premium residential feel.",
  },
  {
    label: "Planning",
    title: "Planned Infrastructure",
    imageSrc:
      "/images/chinar-hills/project-highlights/planned-infrastructure-1200x675.webp",
    imageAlt:
      "Tree-lined planned township road with street lights and utility infrastructure",
    description:
      "Infrastructure details will be confirmed as client-approved project data is finalized.",
  },
  {
    label: "Visit",
    title: "Site Visit Assistance",
    imageSrc:
      "/images/chinar-hills/project-highlights/site-visit-option-09-arrival.webp",
    imageAlt:
      "Site representative assisting a couple during a planned township visit",
    description:
      "A site visit flow is prepared for the next phase once contact details are confirmed.",
  },
] as const;

export type PlotOption = {
  id: string;
  size: string;
  title: string;
  description: string;
  status: "confirmed" | "pending";
  statusLabel: string;
  featured: boolean;
  benefits: readonly string[];
};

export const plotOptions = [
  {
    id: "1000-sq-ft",
    size: "1000 sq.ft",
    title: "Compact Residential Plot",
    description:
      "A compact plot option for buyers exploring efficient family-home planning within Chinar Hills.",
    status: "confirmed",
    statusLabel: "Available for enquiry",
    featured: false,
    benefits: [
      "Family-focused planning",
      "Planned township setting",
      "Site visit assistance",
    ],
  },
  {
    id: "1500-sq-ft",
    size: "1500 sq.ft",
    title: "Balanced Family Plot",
    description:
      "A balanced Chinar Hills plot option offering a thoughtful foundation for comfortable residential planning.",
    status: "confirmed",
    statusLabel: "Available for enquiry",
    featured: false,
    benefits: [
      "Balanced family-home planning",
      "Suitable for family-home planning",
      "Located within the 105.5-acre township",
    ],
  },
  {
    id: "1800-sq-ft",
    size: "1800 sq.ft",
    title: "Spacious Residential Plot",
    description:
      "A spacious enquiry option for buyers exploring additional room for future residential planning.",
    status: "confirmed",
    statusLabel: "Available for enquiry",
    featured: false,
    benefits: [
      "Spacious planning potential",
      "Township surroundings",
      "Requirement-based assistance",
    ],
  },
] as const satisfies readonly PlotOption[];

// Amenities are preview-only until the client confirms the final approved list.
export const amenitiesPreview = [
  {
    title: "Garden / Park",
    imageSrc: "",
    imageAlt: "Garden and park amenity at Chinar Hills",
    description:
      "Landscaped outdoor space for relaxation, play, and everyday time in nature.",
  },
  {
    title: "Wide Roads",
    imageSrc: "",
    imageAlt: "Wide internal road amenity at Chinar Hills",
    description:
      "A comfortable internal-road concept focused on clear residential movement.",
  },
  {
    title: "Street Lights",
    imageSrc: "",
    imageAlt: "Street lighting amenity at Chinar Hills",
    description:
      "A lighting concept intended to support visibility across shared township areas.",
  },
  {
    title: "Security / CCTV",
    imageSrc: "",
    imageAlt: "Security and CCTV amenity at Chinar Hills",
    description:
      "A security category focused on considered access and community awareness.",
  },
  {
    title: "Community Hall",
    imageSrc: "",
    imageAlt: "Community hall amenity at Chinar Hills",
    description:
      "A shared-space concept for neighbourhood gatherings and community activities.",
  },
  {
    title: "Walking / Jogging Track",
    imageSrc: "",
    imageAlt: "Walking and jogging track amenity at Chinar Hills",
    description:
      "An outdoor movement concept for walking, jogging, and an active routine.",
  },
] as const;

export const galleryPreview = [
  {
    category: "Site Photos",
    imageSrc: "",
    imageAlt: "Verified Chinar Hills site photo",
    description: "Verified site imagery will be placed here after client approval.",
  },
  {
    category: "Construction Progress",
    imageSrc: "",
    imageAlt: "Chinar Hills construction progress visual",
    description:
      "A prepared space for future progress visuals and verified updates.",
  },
  {
    category: "Amenities",
    imageSrc: "",
    imageAlt: "Chinar Hills amenity visual",
    description: "Amenity visuals will appear here after the final list is confirmed.",
  },
  {
    category: "Location",
    imageSrc: "",
    imageAlt: "Chinar Hills location and approach visual",
    description:
      "Location and approach visuals will be added after verified assets are available.",
  },
] as const;

export const approvedGalleryItems = galleryPreview.filter((item) =>
  Boolean(item.imageSrc.trim()),
);

export const hasApprovedGalleryMedia = approvedGalleryItems.length > 0;

const primaryNavLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Plots", href: "/plots" },
  { label: "Amenities", href: "/amenities" },
  { label: "Location", href: "/location" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const allNavLinks = primaryNavLinks;

export const navLinks = primaryNavLinks.filter(
  (link) => link.href !== "/gallery" || hasApprovedGalleryMedia,
);

const footerQuickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Plots", href: "/plots" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
] as const;

export const allQuickLinks = footerQuickLinks;

export const quickLinks = footerQuickLinks.filter(
  (link) => link.href !== "/gallery" || hasApprovedGalleryMedia,
);

export const locationAdvantages = [
  {
    title: "Prime Connectivity",
    description:
      "Direct access to Main Bypass Road for everyday travel and residential convenience.",
  },
  {
    title: "Education Access",
    description:
      "Near Sage University, supporting family-focused planning and education access.",
  },
  {
    title: "Calm Township",
    description:
      "A composed township environment rooted in nature, openness, and refined living.",
  },
  {
    title: "Lifestyle Convenience",
    description:
      "Lifestyle destinations and everyday essentials can be highlighted after verification.",
  },
  {
    title: "Growth Potential",
    description:
      "A premium address on a growing Indore corridor with long-term residential relevance.",
  },
  {
    title: "Medical Access",
    description:
      "Healthcare references can be added here after final client confirmation.",
  },
] as const;

export const faqPreview = [
  {
    question: "Where is Chinar Hills located?",
    answer:
      "Chinar Hills is located on Main Bypass Road, near Sage University, Nihalpur Mundi, Kasturba Gram, Indore, Madhya Pradesh 452020, India.",
  },
  {
    question: "What is the project size?",
    answer:
      "Chinar Hills is a 105.5 Acres residential township planned for premium family living in Indore.",
  },
  {
    question: "What plot size is available?",
    answer:
      "The current plot options are 1000, 1500, and 1800 sq.ft. Final availability, inventory, and pricing are subject to client confirmation.",
  },
  {
    question: "How can I book a site visit?",
    answer:
      "You can book a site visit through the enquiry form or CTA once the final contact details are confirmed.",
  },
  {
    question: "Can I get the brochure on WhatsApp?",
    answer:
      "Yes, the WhatsApp brochure flow is planned. The final WhatsApp number and brochure PDF will be added after client confirmation.",
  },
] as const;

export const pendingClientData = [
  "Final contact phone number",
  "Final WhatsApp number",
  "Final brochure PDF",
  "Final price details",
  "Final availability, inventory, and pricing for 1000, 1500, and 1800 sq.ft plots",
  "Final amenities list",
  "Final RERA/legal details if applicable",
  "Final gallery images",
  "Final map embed",
  "Final business/legal entity name",
  "Final privacy policy and disclaimer content",
] as const;
