import type {
  HeroContent,
  StorySection,
  TimelineMarker,
  PrincipleItem,
  AssociationLogo,
  PartnerQuote,
  ContactContent,
  FooterContent,
  LegacyContent,
} from "@/types/content";

const IMG = "https://www.murec.com/images";

export const hero: HeroContent = {
  eyebrow: "78+ Years of Legacy",
  title: "MUREC",
  subtitle:
    "Madhusudan Urban Real Estate Collection — a portfolio built on seven decades of trust, quality before profit, and nation-building through enterprise.",
  cta: { label: "Learn more", href: "https://murec.com/about.php" },
  media: `${IMG}/madhusudan.png`,
};

export const legacy: LegacyContent = {
  id: "legacy",
  eyebrow: "01 — The Legacy",
  title: "The legacy beyond compare",
  body: "For over seven decades, we stood for perseverance, integrity, and nation-building through enterprise. Every step was guided by one oath: quality before profit, trust before everything.",
  cta: { label: "Our History", href: "https://murec.com/legacy.php" },
  stat: {
    value: 78,
    suffix: "+",
    label: "Years of Legacy",
  },
  quote: "Quality before profit. Trust before everything.",
  quoteAttribution: "The Madhusudhan Family Oath",
  image: "https://murec.com/images/mission.jpg",
};

export const timeline: TimelineMarker[] = [
  { year: "1948", label: "The oath is taken" },
  { year: "1976", label: "Enterprise, at nation-scale" },
  { year: "2004", label: "Trust, compounded" },
  { year: "2026", label: "MUREC Collection" },
];

export const principles: {
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  items: PrincipleItem[];
} = {
  eyebrow: "02 — Living by Principles",
  title: "Living by principles",
  body: "MUREC is guided by values that shape every decision — building trust, delivering quality, practicing transparency, and embracing innovation as the foundation of everything we create.",
  cta: { label: "Explore More", href: "https://murec.com/principles.php" },
  items: [
    {
      index: "I",
      icon: "shield",
      title: "Trust",
      description:
        "Built quietly, decade over decade, and never traded for margin.",
    },
    {
      index: "II",
      icon: "gem",
      title: "Quality",
      description:
        "Quality before profit — the oath that has outlasted every market cycle.",
    },
    {
      index: "III",
      icon: "eye",
      title: "Transparency",
      description: "Every commitment made in the open, and kept the same way.",
    },
    {
      index: "IV",
      icon: "spark",
      title: "Innovation",
      description: "Embraced as the foundation for what we build next.",
    },
  ],
};

export const collection: StorySection = {
  id: "collection",
  eyebrow: "03 — The Collection",
  title: "MUREC Collection",
  body: "A portfolio shaped by legacy and guided by vision, the MUREC Collection is where every project reflects our way of building.",
  cta: { label: "Discover More", href: "https://murec.com/Forest-Walk.php" },
};

export const designPhilosophy: StorySection = {
  id: "design-philosophy",
  eyebrow: "04 — IGBC Certified",
  title: "A design philosophy, rooted in responsibility",
  body: "The first MUREC collection is envisioned to align with IGBC certification standards, reflecting a commitment to responsible development. From efficient resource planning to healthier living environments, sustainability is integrated as a core design principle — thoughtfully, quietly, and with long-term impact in mind.",
  cta: {
    label: "Discover More",
    href: "https://murec.com/Design-Philosophy.php",
  },
};

export const designPillars = [
  {
    label: "Resource Planning",
    detail: "Efficient use, by design, not by offset.",
  },
  {
    label: "Healthier Environments",
    detail: "Living spaces planned around wellbeing.",
  },
  {
    label: "Long-term Impact",
    detail: "Sustainability as a foundation, not a feature.",
  },
];

export const associations: {
  eyebrow: string;
  title: string;
  logos: AssociationLogo[];
} = {
  eyebrow: "Our Associations",
  title: "In good company",
  logos: [
    { name: "Association 1", src: `${IMG}/o1.png` },
    { name: "Association 2", src: `${IMG}/o2.png` },
    { name: "Association 3", src: `${IMG}/o3.png` },
    { name: "Association 5", src: `${IMG}/o5.png` },
    { name: "Association 6", src: `${IMG}/o6.png` },
    { name: "HDFC", src: `${IMG}/hdfc.svg` },
    { name: "Association 7", src: `${IMG}/o7.png` },
    { name: "Association 8", src: `${IMG}/o8.png` },
    { name: "Association 9", src: `${IMG}/o9.png` },
  ],
};

export const partners: {
  eyebrow: string;
  title: string;
  items: PartnerQuote[];
} = {
  eyebrow: "From Our Partners",
  title: "Voices behind the vision",
  items: [
    {
      name: "Malchand",
      role: "Scale Model Partner",
      quote:
        "The scale model for Murec will serve as a tangible representation of the proposed development.",
      avatar: `${IMG}/team_1.webp`,
      logo: `${IMG}/fineart.jpg`,
    },
    {
      name: "Bobby Mukherrji",
      role: "Interior Design Partner",
      quote:
        "We are engaged to conceptualize the interiors for Murec's clubhouse and tower lobbies, with a focus on refined luxury and strong spatial identity.",
      avatar: `${IMG}/team_2.webp`,
      logo: `${IMG}/bobyloog.png`,
    },
    {
      name: "Goonmeet Ji",
      role: "Architecture Partner",
      quote:
        "We are engaged to sculpt the architectural vision for Murec as a contemporary residential landmark — an address conceived for refined urban living.",
      avatar: `${IMG}/team_3.webp`,
      logo: `${IMG}/desingform.png`,
    },
    {
      name: "Shivam Patodia",
      role: "Growth Partner, Propacity",
      quote:
        "Propacity is proud to partner with MUREC as its mandate-led growth partner, reflecting strategic thinking and a shared vision of building a scalable, future-forward real estate brand.",
      avatar: `${IMG}/t3_01.webp`,
    },
  ],
};

export const contact: ContactContent = {
  eyebrow: "Get in Touch",
  title: "Looking to collaborate, invest, or simply know more?",
  body: "Reach out and let's connect.",
  cta: { label: "Contact Us", href: "https://murec.com/contact.php" },
};

export const footer: FooterContent = {
  addressLabel: "Corporate Address",
  address:
    "Madhusudan, 2nd Floor, Riana Towers, 51-52, Noida Sector 136, Uttar Pradesh - 201301",
  email: "info@murec.com",
  phone: "+91 97177 73229",
  disclaimer:
    "This website is purely conceptual and not a legal document. All layouts, specifications, amenities, and visuals are subject to change as may be decided by MUREC or the competent authority. No information herein shall be construed as an offer, solicitation, or invitation to purchase. Interested parties are requested to verify all details, including approvals, specifications, and prices, directly with MUREC before making any commitments.",
  copyright: "Copyright \u00A9 2026 | Privacy Policy",
  poweredBy: "Powered by Propacity",
  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61586724462166",
    },
    { label: "YouTube", href: "https://www.youtube.com/@Murec_official" },
    { label: "Instagram", href: "https://www.instagram.com/murec_official/" },
  ],
};

export const navLinks = [
  { label: "Home", href: "https://murec.com/?skip_loader=true" },
  { label: "About Us", href: "https://murec.com/about.php" },
  { label: "Our Legacy", href: "https://murec.com/legacy.php" },
  { label: "The MUREC Collection", href: "https://murec.com/Forest-Walk.php" },
  { label: "Careers", href: "https://murec.com/career.php" },
  { label: "Media", href: "https://murec.com/news.php" },
  { label: "Blogs", href: "https://murec.com/Blog.php" },
  { label: "Contact Us", href: "https://murec.com/contact.php" },
];

export const logo = `/images/murec.png`;
export const heroVideo = `${IMG}/homevideo.mp4`;
