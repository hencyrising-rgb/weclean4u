import type { Faq, Item, Service, ServiceInput } from './types';
import { defaultFaqs } from './common';

/** slug -> image file in public/images/services (order matches the Figma grid) */
const imageBySlug: Record<string, string> = {
  'office-cleaning': '/images/services/service1.png',
  'deep-cleaning': '/images/services/service2.png',
  'window-cleaning': '/images/services/service3.png',
  'carpet-cleaning': '/images/services/service4.png',
  'upholstery-cleaning': '/images/services/service5.png',
  'air-conditioner-cleaning': '/images/services/service6.png',
  'mattress-cleaning': '/images/services/service7.png',
  'end-of-tenancy-cleaning': '/images/services/service8.png',
  'yacht-cleaning': '/images/services/service9.png',
  'after-builders-cleaning': '/images/services/service10.png',
  'high-level-cleaning': '/images/services/service11.png',
  'after-party-cleaning': '/images/services/service12.png',
};

const img = (slug: string) => imageBySlug[slug] ?? `/images/services/${slug}.png`;

/** Slider order = Figma order */
export const sliderOrder = Object.keys(imageBySlug);

const items = (rows: [string, string, string][]): Item[] =>
  rows.map(([icon, title, text]) => ({ icon, title, text }));
const faqs = (rows: [string, string][]): Faq[] => rows.map(([q, a]) => ({ q, a }));

/** Anything a service does not define falls back to these. */
const defaults = (name: string, image: string): Omit<Service, 'slug' | 'name' | 'image'> => ({
  heroTitle: `*${name}* in ~Limassol~`,
  heroText: `Professional ${name.toLowerCase()} by a trained, insured and supervised team in Limassol, Cyprus.`,
  heroCta: "Let's Talk!",
  heroBullets: ['Fast & professional service', 'Fresh, clean results'],
  intro: {
    paragraphs: [`Our ${name.toLowerCase()} service is delivered by a trained team using professional equipment, so you get a consistent result every time.`],
    bullets: ['Professional equipment and methods', 'Trained, vetted and insured cleaners', 'Clear quote with no hidden fees'],
    images: [image],
  },
  problems: items([
    ['lucide:layers', 'Built-up Dirt', 'Remove accumulated dirt and grime from frequently used areas.'],
    ['lucide:wind', 'Hidden Dust', 'Clean overlooked spaces where dust and debris build up.'],
    ['lucide:droplet', 'Stains & Marks', 'Target stubborn marks and difficult surface stains.'],
    ['lucide:search', 'Hard-to-Reach Areas', 'Thorough cleaning of corners, edges and fine details.'],
    ['lucide:clock', 'Lack of Time', 'Get a complete clean without spending your valuable time.'],
  ]),
  included: items([
    ['lucide:clipboard-check', 'Inspection', 'We assess the area and agree what needs extra attention.'],
    ['lucide:spray-can', 'Deep Clean', 'Thorough cleaning with professional products and tools.'],
    ['lucide:sparkles', 'Detail Work', 'Fine detail on surfaces, edges and hard-to-reach spots.'],
    ['lucide:badge-check', 'Final Check', 'A final walk-through to make sure everything is spotless.'],
  ]),
  faqs: defaultFaqs(name),
});

const raw: ServiceInput[] = [
  {
    slug: 'office-cleaning',
    name: 'Office Cleaning',
    heroTitle: "*Office Cleaning* in ~Limassol~ You Don't Have to ~Manage.~",
    heroText: 'A dedicated, supervised cleaning team for your Limassol office, working to a site-specific checklist, so nothing gets missed and you never have to chase a cleaner again.',
    heroCta: 'Want To Know How?',
    heroBullets: ['Takes 30 seconds', 'No obligation'],
    problems: items([
      ['lucide:circle-alert', 'Inconsistent Cleaning', 'Quality varies from visit to visit.'],
      ['lucide:users', 'Unreliable Staff', 'Different cleaners every time.'],
      ['lucide:search', 'Missed Areas', 'Important areas often overlooked.'],
      ['lucide:message-circle', 'Poor Communication', 'Hard to get updates or support.'],
      ['lucide:euro', 'Hidden Costs', 'Unexpected charges and unclear pricing.'],
    ]),
    included: items([
      ['lucide:monitor', 'Desks & Workstations', 'Dusting desks, wiping work surfaces and keeping workstations clean and organised.'],
      ['lucide:users', 'Meeting Rooms', 'Cleaning meeting tables, chairs and shared surfaces to keep rooms ready for your next meeting.'],
      ['lucide:utensils', 'Kitchens & Break Areas', 'Wiping countertops, cleaning sinks and keeping shared kitchen and break areas tidy.'],
      ['lucide:bath', 'Washrooms', 'Cleaning toilets, sinks and surfaces to keep washrooms fresh and hygienic.'],
    ]),
  },
  {
    slug: 'deep-cleaning',
    name: 'Deep Cleaning',
    heroTitle: '*Deep Cleaning* in ~Limassol~ For a Fresh Start',
    heroText: 'Bring your home or business back to its best with a thorough, professional deep cleaning service tailored to your space.',
    intro: {
      paragraphs: [
        'A deep cleaning service is a thorough and intensive cleaning process that goes beyond regular cleaning tasks. It targets areas that are often overlooked during routine cleaning, ensuring every nook and cranny is cleaned to a high standard.',
        'This type of service is ideal for homes, offices, or spaces that require a more detailed and extensive cleaning approach.',
      ],
      bullets: ['Deep cleaning of floors, walls, ceilings, and surfaces to remove dust and debris.', 'Thorough sanitisation of kitchens, bathrooms, and other high-traffic areas.', 'Cleaning and polishing of fixtures, windows, and hardware for a sparkling finish.'],
      images: [img('deep-cleaning')],
    },
    problems: items([
      ['lucide:layers', 'Built-Up Dirt', 'Remove accumulated dirt and grime from frequently used areas.'],
      ['lucide:search', 'Hidden Dust', 'Clean overlooked spaces where dust and debris build up.'],
      ['lucide:droplet', 'Grease & Stains', 'Target stubborn marks and difficult surface stains.'],
      ['lucide:corner-down-right', 'Hard-to-Reach Areas', 'Thorough cleaning for corners, edges and details.'],
      ['lucide:clock', 'Lack of Time', 'Get a complete clean without spending your valuable time.'],
    ]),
    included: items([
      ['lucide:cooking-pot', 'Kitchens & Appliances', 'Deep cleaning for surfaces, cupboards, appliances, and hard-to-reach areas.'],
      ['lucide:bath', 'Bathrooms & Toilets', 'Remove built-up grime and leave every bathroom fresh and hygienic.'],
      ['lucide:armchair', 'Living & Bedrooms', 'Clean surfaces, furniture, floors, and overlooked areas throughout your home.'],
      ['lucide:brush', 'Floors & Surfaces', 'Detailed cleaning of floors and surfaces to remove build-up.'],
    ]),
  },
  {
    slug: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    heroTitle: '*Carpet Cleaning* in ~Limassol~ Bring Your ~Carpets Back to Life~',
    heroText: 'Remove embedded dirt, stains, dust, and allergens with professional carpet cleaning that leaves your space looking fresh and feeling clean.',
    heroBullets: ['Fast & Professional Service', 'Fresh, Clean Results'],
    intro: {
      paragraphs: [
        'Carpets can make your home or office feel warm and comfortable, but over time, they collect dust, dirt, allergens, and stains that regular vacuuming can not remove. That is where WeClean4U comes in.',
        'We use powerful cleaning equipment to extract embedded dirt, bacteria, and allergens, leaving your carpets hygienic, fresh-smelling, and looking like new.',
      ],
      bullets: ['Deep steam cleaning to remove dirt and stains from carpet fibers', 'Vacuuming and dust extraction to get rid of allergens and bacteria', 'Stain and spot treatment for tough spills and marks', 'Odour removal and deodorising for a fresh-smelling carpet', 'Fast-drying process so your carpets are ready to use sooner'],
      images: [img('carpet-cleaning')],
    },
    problems: items([
      ['lucide:layers', 'Embedded Dirt', 'Remove dirt and dust trapped deep within carpet fibres.'],
      ['lucide:droplet', 'Stubborn Stains', 'Treat everyday spills, marks, and visible stains.'],
      ['lucide:wind', 'Unpleasant Odours', 'Help refresh carpets affected by trapped odours.'],
      ['lucide:flower-2', 'Dust & Allergens', 'Help reduce build-up and allergens from your carpet.'],
      ['lucide:sun-dim', 'Dull Appearance', 'Revive tired-looking carpets and restore a cleaner appearance.'],
    ]),
    included: items([
      ['lucide:search', 'Carpet Inspection', 'We assess your carpet type, condition, and areas that need extra attention.'],
      ['lucide:spray-can', 'Deep Dirt Removal', 'Remove embedded dirt, dust, and build-up from deep carpet fibres.'],
      ['lucide:droplet', 'Stain Treatment', 'Target visible stains and marks using suitable cleaning methods.'],
      ['lucide:sparkles', 'Carpet Refresh', 'Leave your carpet looking, feeling, and smelling revitalised.'],
    ]),
    faqs: faqs([
      ['How often should I have my carpets professionally cleaned?', 'The ideal frequency depends on foot traffic, pets, children, and the overall use of your carpet.'],
      ['Can you remove all carpet stains?', 'We treat most stains. Results depend on the stain type and how long it has been there.'],
      ['How long does carpet cleaning take?', 'It depends on the size and condition of the carpet. We confirm timing in your quote.'],
      ['How long will my carpets take to dry?', 'Usually a few hours, thanks to our fast-drying process.'],
      ['Do I need to move furniture before the cleaning?', 'Light furniture can be moved by our team. Please clear fragile items beforehand.'],
    ]),
  },
  {
    slug: 'upholstery-cleaning',
    name: 'Upholstery Cleaning',
    heroTitle: '*Sofa & Upholstery Cleaning* in ~Limassol~',
    heroText: 'Refresh your sofas and upholstery furniture with professional cleaning that tackles everyday dirt, fabric stains, pet hair, and unwanted odours.',
    heroBullets: ['Professional Furniture Care', 'Fabric-Suitable Cleaning', 'Fresh & Cleaner Results'],
    intro: {
      paragraphs: [
        'Over time, sofas, chairs, and other upholstered furniture collect dust, allergens, stains, and odours, making them look dull and feel less fresh.',
        'Using safe, professional cleaning techniques, we remove deep-seated dirt, stains, and bacteria without damaging delicate fabrics.',
      ],
      bullets: ['Deep fabric cleaning to remove dirt, dust, and allergens', 'Stain and spot treatment for sofas, chairs, and cushions', 'Odour removal to refresh and deodorise fabrics', 'Gentle but effective cleaning methods suitable for all upholstery types', 'Fabric protection treatment (optional) to extend the life of your furniture'],
      images: [img('upholstery-cleaning')],
    },
    problems: items([
      ['lucide:cup-soda', 'Food & Drink Spills', 'Remove visible marks and residue caused by accidental spills.'],
      ['lucide:droplet', 'Body Oils & Grease', 'Target accumulated oils and greasy marks from frequent use.'],
      ['lucide:paw-print', 'Pet Hair & Dander', 'Remove pet hair and accumulated particles from upholstered furniture.'],
      ['lucide:wind', 'Trapped Odours', 'Help refresh sofas affected by food spills, pets, and everyday use.'],
      ['lucide:shirt', 'Fabric Discolouration', 'Refresh dull-looking upholstery affected by accumulated dirt.'],
    ]),
    included: items([
      ['lucide:clipboard-check', 'Fabric Assessment', 'We check the upholstery material, condition, and cleaning requirements before starting.'],
      ['lucide:brush', 'Dust & Debris Removal', 'Remove loose dust, crumbs, pet hair, and debris from furniture surfaces.'],
      ['lucide:droplet', 'Spot & Stain Treatment', 'Focus on visible spills, food marks, and problem areas using suitable methods.'],
      ['lucide:armchair', 'Deep Upholstery Clean', 'Clean fabric surfaces and leave your furniture fresher and cleaner.'],
    ]),
    faqs: faqs([
      ['How often should I have my sofa professionally cleaned?', 'We recommend professional cleaning based on furniture usage, household conditions, pets, and visible dirt or stains.'],
      ['Can you remove stubborn stains from my sofa?', 'We treat most stains. Results depend on the fabric and the stain type.'],
      ['Which types of upholstered furniture can you clean?', 'Sofas, armchairs, dining chairs, cushions and more.'],
      ['How long does sofa cleaning take?', 'Usually 1-3 hours depending on size and condition.'],
      ['How long does it take for my sofa to dry?', 'Most sofas are dry within a few hours.'],
    ]),
  },
  {
    slug: 'mattress-cleaning',
    name: 'Mattress Cleaning',
    heroTitle: '*Mattress Cleaning* in ~Limassol~ Enjoy a Fresher, ~Cleaner Night\'s Sleep~',
    heroText: 'Refresh your mattress with professional cleaning that targets accumulated dust, everyday stains, sweat residue, and unwanted odours.',
    heroBullets: ['Professional Mattress Care', 'Fresher Sleeping Environment', 'Reliable Cleaning Team'],
    intro: {
      paragraphs: [
        'Your mattress is one of the most used and least cleaned items in your home. Over time, it collects dust mites, sweat, bacteria, and allergens, which can affect your sleep quality and health.',
        'Our Mattress Cleaning Service is designed to deep clean, sanitise, and refresh your mattress, ensuring a healthier and more hygienic sleeping environment.',
      ],
      bullets: ['Deep vacuuming to extract dust, dirt, and allergens', 'Stain removal treatment for sweat, spills, and other marks', 'Odour neutralisation for a fresher, cleaner mattress', 'Sanitisation and disinfection to eliminate bacteria and dust mites', 'Drying process for a quick and hassle-free experience'],
      images: [img('mattress-cleaning')],
    },
    problems: items([
      ['lucide:wind', 'Dust & Allergens', 'Remove accumulated dust and particles from the mattress surface.'],
      ['lucide:droplet', 'Sweat & Body Oils', 'Target oils and marks caused by regular sleeping use.'],
      ['lucide:cup-soda', 'Food & Drink Stains', 'Treat visible spills and stubborn marks affecting your mattress.'],
      ['lucide:sparkles', 'Unpleasant Odours', 'Help remove mattresses affected by sweat, spills, and everyday use.'],
      ['lucide:bed', 'Dull & Unfresh Surface', 'Refresh mattresses affected by accumulated dirt and regular use.'],
    ]),
    included: items([
      ['lucide:search', 'Mattress Inspection', 'We assess the mattress material, condition, and areas requiring extra attention.'],
      ['lucide:brush', 'Dust & Debris Removal', 'Remove loose dust, surface debris, and accumulated particles from the mattress.'],
      ['lucide:droplet', 'Stain & Spot Treatment', 'Target visible spills, marks, and everyday stains using suitable methods.'],
      ['lucide:bed', 'Deep Mattress Clean', 'Clean the mattress and leave it fresher and more hygienic.'],
    ]),
    faqs: faqs([
      ['How often should I have my mattress professionally cleaned?', 'Cleaning frequency depends on usage, household conditions, pets, and visible dirt or stains. Regular inspection helps determine when professional cleaning is needed.'],
      ['Can you remove sweat stains from mattresses?', 'We treat most sweat stains. Results depend on the stain age and mattress material.'],
      ['Can mattress cleaning help remove unpleasant odours?', 'Yes, our odour neutralisation step leaves your mattress fresher.'],
      ['How long does mattress cleaning take?', 'Usually around an hour per mattress.'],
      ['Do I need to remove my bedsheets before cleaning?', 'Yes, please remove bedsheets and covers before we arrive.'],
    ]),
  },
  { slug: 'window-cleaning', name: 'Window Cleaning' },
  { slug: 'air-conditioner-cleaning', name: 'Air Conditioner Cleaning' },
  { slug: 'end-of-tenancy-cleaning', name: 'End Of Tenancy Cleaning' },
  { slug: 'yacht-cleaning', name: 'Yacht Cleaning' },
  { slug: 'after-builders-cleaning', name: 'After Builders Cleaning' },
  { slug: 'high-level-cleaning', name: 'High-Level Cleaning' },
  { slug: 'after-party-cleaning', name: 'After Party Cleaning' },
];

export const services: Service[] = raw.map((s) => {
  const image = img(s.slug);
  return { ...defaults(s.name, image), ...s, image };
});

export const getService = (slug: string) => services.find((s) => s.slug === slug);