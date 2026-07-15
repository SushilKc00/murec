export interface NavLink {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: CtaLink;
  media: string;
}

export interface StorySection {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: CtaLink;
}

export interface LegacyContent extends StorySection {
  stat: {
    value: number;
    suffix: string;
    label: string;
  };
  quote: string;
  quoteAttribution: string;
  image: string;
}

export interface TimelineMarker {
  year: string;
  label: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
  icon: string;
}

export interface AssociationLogo {
  name: string;
  src: string;
}

export interface PartnerQuote {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  logo?: string;
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  body: string;
  cta: CtaLink;
}

export interface FooterContent {
  addressLabel: string;
  address: string;
  email: string;
  phone: string;
  disclaimer: string;
  copyright: string;
  poweredBy: string;
  socials: { label: string; href: string }[];
}
