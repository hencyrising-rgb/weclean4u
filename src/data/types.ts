import type { managedItems, steps, comparison } from './common';

export interface Item {
  /** PNG path, for example /images/icons/dust.png */
  
  icon: string;
  title: string;
  text: string;
}
export interface Faq { q: string; a: string }

/** A section that has a badge, a subtitle and a list of cards. */
export interface Block {
  badge: string;
  subtitle: string;
  items: Item[];
}

export interface ServiceIntro {
  badge: string;
  paragraphs: string[];
  bullets: string[];
  closing?: string;   // line under the bullets, e.g. "A clean carpet means a healthier, fresher space! 🌿"
  bookLine: string;   // "📅 Book your Carpet Cleaning today and ..."
  images: string[];   // 1 or 2 images
}

export interface Service {
  slug: string;
  name: string;               // used in headings: "What's Included in Our *{name}*"
  shortName?: string;         // used in "Common *{shortName}* Problems" and "A Managed *{shortName}* Service" (defaults to name)
  image: string;              // card / slider thumbnail
  heroImage: string;  
  hideInSlider?: boolean;        // hero background, different on every page
  variant?: 'office';         // only the office page sets this

  heroTitle: string;          // *blue words*  ~orange words~
  heroText: string;
  heroCta: string;
  heroBullets: string[];

  intro?: ServiceIntro;       // office page has none -> section is hidden

  problems: Block;
  included: Block;
  managed: Omit<Block, 'items'> & { items?: Item[] }; // items fall back to common managedItems

  steps?: typeof steps;
  comparison?: typeof comparison;

  faqSubtitle?: string;
  faqs: Faq[];
}

export type ServiceInput = Partial<Omit<Service, 'slug' | 'name' | 'image'>> &
  Pick<Service, 'slug' | 'name'>;

export interface Product {
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description?: string;
}