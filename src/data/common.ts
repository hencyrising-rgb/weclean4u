import type { Item } from './types';

const items = (rows: [string, string, string][]): Item[] =>
  rows.map(([icon, title, text]) => ({
    icon: icon.startsWith('/images/')
      ? icon
      : `/images/icons/${icon.replace(/^lucide:/, '').replace(/\//g, '-')}.png`,
    title,
    text,
  }));


export const managedItems = items([
  ['/images/icons/user3.png', 'Assigned Team', 'Your own dedicated cleaning team, not whoever is free that day.'],
  ['/images/icons/file.png', 'Cleaning Checklist', 'Site-specific tasks and schedules agreed for your space.'],
  ['/images/icons/user (2).png', 'Supervisor Oversight', 'Regular site visits and check-ins, so standards dont slip.'],
  ['/images/icons/check (2).png', 'Quality Control', 'Consistent results you can rely on, visit after visit.'],
]);

export const steps = [
  { title: 'Get in Touch', text: 'Send the short form or message us on WhatsApp. It takes about 30 seconds.' },
  { title: 'We Assess Your Space', text: 'We discuss your Limassol space, its size and requirements, then confirm a plan and a clear price.' },
  { title: 'We Start Cleaning', text: 'Your dedicated team gets to work on your schedule.' },
];

export const comparison = [
  ['When the cleaner is sick or on holiday', 'Replacement cover arranged for you', 'You find cover, or the space goes uncleaned'],
  ['Who checks the quality', 'Supervisor site visits and check-ins', 'You do, when you notice something'],
  ['What gets cleaned each visit', 'Agreed site-specific checklist', 'Whatever gets remembered'],
  ['Consistency', 'Same assigned team every visit', 'Depends on who turns up'],
  ['Insurance', 'Fully insured service', 'You need to ask and verify'],
  ['Pricing', 'Clear quote, no hidden fees', 'Often informal, extras appear later'],
  ['Your time', 'Nothing to manage', 'Managing, chasing, re-explaining'],
];

export const reviews = [
  {
    name: 'Luiza Shahbazyan',
    role: 'Petrides & Co. Accountants',
    image: '/images/clients/client.png',
    text: '“I am super happy with the service. I booked an appointment online to clean my sofa and everything was smooth end to end. The team was friendly and professional and my sofa looks like new now.”',
  },
  {
    name: 'Svyatoslav Dormidontov',
    role: 'Petrides & Co. Accountants',
    image: '/images/clients/client2.png',
    text: '"We ordered service from this company for the second time today. The guys came on time and cleaned our sofas and big carpet very well and quite fast. Very friendly and professionally company. Definitely ask them to come back again."',
  },
  {
    name: 'Elena Stavrou',
    role: 'Limassol Dental Practice',
    image: '/images/clients/client3.png',
    text: '"Very happy with the service provided.We requested for window and sofa cleaning. The job was done professionally and with highest standards.Definitely not the last time we trust this company."',
  },
  {
    name: 'Christos Nicolaou',
    role: 'Hub Limassol',
    image: '/images/clients/client4.png',
    text: '"I am super happy with the service. I booked an appointment online to clean my sofa and everything was smooth end to end. The team was friendly and professional and my sofa looks like new now.”',
  },
];

export const defaultFaqs = (name: string) => [
  { q: `How much does ${name.toLowerCase()} cost in Limassol?`, a: 'Pricing depends on size, frequency and requirements. We provide a clear fixed quote after a free assessment - no hidden costs.' },
  { q: 'Do you provide your own cleaning products and equipment?', a: 'Yes. Our teams arrive with professional products and equipment.' },
  { q: 'Can you clean in the evening, morning or on weekends?', a: 'Yes, we work around your schedule, including evenings and weekends.' },
  { q: 'Will we get the same cleaners every time?', a: 'Yes. We assign a dedicated team so you get consistent results.' },
  { q: 'What happens if our cleaner is unavailable?', a: 'We arrange replacement cover so your space is never left uncleaned.' },
  { q: 'Are you insured?', a: 'Yes, our service is fully insured.' },
];
