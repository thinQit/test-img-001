export type Hero = {
  id: string;
  title: string;
  tagline: string;
  ctaText: string;
  ctaUrl: string;
  screenshotUrl?: string | null;
};

export type Feature = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  priceMonthly: number | null;
  priceYearly: number | null;
  features: string[];
  isRecommended: boolean;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatarUrl?: string | null;
};

export type SiteSettings = {
  id?: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogImage?: string | null;
};
