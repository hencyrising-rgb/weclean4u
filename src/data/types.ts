export interface Item { icon: string; title: string; text: string }
export interface Faq { q: string; a: string }

export interface Service {
  slug: string;
  name: string;
  image: string;
  heroTitle: string;
  heroText: string;
  heroCta: string;
  heroBullets: string[];
  intro: { paragraphs: string[]; bullets: string[]; images: string[] };
  problems: Item[];
  included: Item[];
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
  description: string;
}
