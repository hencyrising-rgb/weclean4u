import type { Faq, Item, Service } from './types';

/* ------------------------------------------------------------------ *
 * Small helpers so every page below stays short and readable.
 * Icons live in /public/images/icons/<name>.png. Rename them to match your files.
 * ------------------------------------------------------------------ */
type Row = [icon: string, title: string, text: string];

const list = (rows: Row[]): Item[] =>
  rows.map(([icon, title, text]) => {
    const imagePath = icon.startsWith('/images/')
      ? icon
      : `/images/icons/${icon.substring(icon.lastIndexOf('/') + 1)}`;

    return {
      icon: imagePath.endsWith('.png') ? imagePath : `${imagePath}.png`,
      title,
      text,
    };
  });

const qa = (rows: [q: string, a: string][]): Faq[] => rows.map(([q, a]) => ({ q, a }));

/** Card image, hero image and intro images follow one naming rule per slug. */
const base = (slug: string) => ({
  slug,
  image: `/images/services/${slug}.jpg`,
  heroImage: `/images/hero/${slug}.jpg`,
});
const photo = (slug: string, n: number) => `/images/services/${slug}-${n}.jpg`;

/** Managed cards used by the Office and Deep Cleaning pages. */
/** Managed cards used by the Office and Deep Cleaning pages. */
const teamManaged = (space: string): Item[] =>
  list([
    ['user3', 'Assigned Team', 'Your own dedicated cleaning team, not whoever is free that day.'],
    ['file', 'Cleaning Checklist', `Site-specific tasks and schedules agreed for your ${space}.`],
    ['user (2)', 'Supervisor Oversight', "Regular site visits and check-ins, so standards don't slip."],
    ['check (2)', 'Quality Control', 'Consistent results you can rely on, visit after visit.'],
  ]);
const managedSubtitle = (what: string) =>
  `Professional ${what} with attention to detail, suitable cleaning methods, and reliable service.`;

/* ------------------------------------------------------------------ *
 * Pages (order = order in the header dropdown and the services slider)
 * ------------------------------------------------------------------ */
export const services: Service[] = [
  /* 1 ─ OFFICE (different layout: no intro, sectors section, other order) */
  {
    ...base('office-cleaning'),
    name: 'Office Cleaning',
    variant: 'office',
    heroTitle: "*Office Cleaning* in Limassol You Don't ~Have to Manage.~",
    heroText:
      'A dedicated, supervised cleaning team for your Limassol office, working to a site-specific checklist, so nothing gets missed and you never have to chase a cleaner again.',
    heroCta: 'Want To Know How?',
    heroBullets: ['Takes 30 seconds', 'No obligation'],
   problems: {
  badge: 'Tired of chasing your cleaner?',
  subtitle: 'If your Limassol office has dealt with any of these, our service was built to fix them.',
  items: list([
    ['/images/services/office-cleaning/problem.png', 'Inconsistent Cleaning', 'Quality varies from visit to visit.'],
    ['/images/services/office-cleaning/problem2.png', 'Unreliable Staff', 'Different cleaners every time.'],
    ['/images/services/office-cleaning/problem3.png', 'Missed Areas', 'Important areas are often overlooked.'],
    ['/images/services/office-cleaning/problem4.png', 'Poor Communication', 'Hard to get updates or support.'],
    ['/images/services/office-cleaning/problem5.png', 'Hidden Costs', 'Unexpected charges and unclear pricing.'],
  ]),
},

included: {
  badge: 'The everyday details, taken care of',
  subtitle: 'A cleaner, healthier and more productive workplace. Every office is different, so your checklist is built around your space.',
  items: list([
    ['/images/services/office-cleaning/includes/desk.png', 'Desks & Workstations', 'Dusting, wiping work surfaces and keeping workstations clean and organised.'],
    ['/images/services/office-cleaning/includes/room.png', 'Meeting Rooms', 'Cleaning meeting tables, chairs and shared surfaces to keep rooms ready for your next meeting.'],
    ['/images/services/office-cleaning/includes/kitchen.png', 'Kitchens & Break Areas', 'Wiping countertops, cleaning sinks and keeping shared kitchen and break areas tidy.'],
    ['/images/services/office-cleaning/includes/washroom.png', 'Washrooms', 'Cleaning toilets, basins and surfaces to keep washrooms fresh and hygienic.'],
  ]),
},
    managed: {
      badge: 'A service, a system, peace of mind.',
      subtitle: 'A structured, hands-off service, so you never have to supervise the cleaning yourself.',
      items: teamManaged('office'),
    },
    faqSubtitle: 'Quick answers to common questions about office cleaning in Limassol.',
    faqs: qa([
      ['How much does office cleaning in Limassol cost?', 'Pricing depends on office size, frequency and requirements. We provide a clear fixed quote after a free assessment – no hidden costs.'],
      ['Do you provide your own cleaning products and equipment?', 'Yes. We bring all professional products and equipment, so there is nothing for you to supply.'],
      ['Can you clean only in the evening, morning or on weekends?', 'Yes. We schedule around your working hours, including early mornings, evenings and weekends.'],
      ['Which areas of my office do you clean?', 'Desks, meeting rooms, kitchens, washrooms, floors and entrance areas, all following a checklist we agree with you.'],
      ['Do you work with small offices as well as large companies?', 'Yes. We set up the service around the size and needs of each office, from small teams to multi-floor companies.'],
      ['Will we get the same cleaners every time?', 'Yes. You get an assigned team that knows your office and your checklist.'],
      ['What happens if our cleaner is unavailable?', 'We arrange replacement cover, so your office is never left uncleaned.'],
      ['Are you insured?', 'Yes. Our service is fully insured for your peace of mind.'],
    ]),
  },

  /* 2 ─ DEEP CLEANING (intro has bullets inside the main block and a single image) */
  {
    ...base('deep-cleaning'),
    name: 'Deep Cleaning',
    heroTitle: '*Deep Cleaning* in Limassol For a Fresh Start',
    heroText:
      'Bring your home or business back to its best with a thorough, professional deep cleaning service tailored to your space.',
    heroCta: "Let's Talk!",
    heroBullets: ['Takes 30 seconds', 'No obligation'],
    intro: {
      badge: 'Deep cleaning made simple',
      paragraphs: [
        'A deep cleaning service is a thorough and intensive cleaning process that goes beyond regular cleaning tasks. It targets areas that are often overlooked during routine cleaning, ensuring every nook and cranny is cleaned to a high standard. This type of service is ideal for homes, offices, or spaces that require a more detailed and extensive clean.',
      ],
      bullets: [
        'Deep cleaning of floors, walls, ceilings, and surfaces to remove dust and debris.',
        'Thorough sanitisation of kitchens, bathrooms, and other high-traffic areas.',
        'Cleaning and polishing of fixtures, windows, and hardware for a sparkling finish.',
      ],
      bookLine: '',
      images: [photo('deep-cleaning', 1)],
    },
    problems: {
      badge: 'Is your space due for a deep clean?',
      subtitle: 'Some areas need more than regular cleaning. Our deep cleaning service tackles stubborn dirt and neglected spaces.',
      items: list([
        ['problems/dirt', 'Built-Up Dirt', 'Remove accumulated dirt and grime from frequently used areas.'],
        ['problems/dust', 'Hidden Dust', 'Clean overlooked spaces where dust and debris build up.'],
        ['problems/grease', 'Grease & Stains', 'Target stubborn grease, marks, and difficult surface stains.'],
        ['problems/corner', 'Hard-to-Reach Areas', 'Thorough cleaning for corners, edges, and often-missed spaces.'],
        ['problems/time', 'Lack of Time', 'Get a complete clean without spending your valuable time.'],
      ]),
    },
    included: {
      badge: 'A complete deep clean',
      subtitle: 'A detailed cleaning service designed to refresh your space from top to bottom.',
      items: list([
        ['included/kitchen', 'Kitchens & Appliances', 'Deep cleaning for surfaces, cupboards, appliances, and hard-to-reach areas.'],
        ['included/bathroom', 'Bathrooms & Toilets', 'Remove built-up grime and leave every bathroom fresh and hygienic.'],
        ['included/living', 'Living & Bedrooms', 'Clean surfaces, furniture, floors, and overlooked areas throughout your home.'],
        ['included/floor', 'Floors & Surfaces', 'Detailed cleaning of floors and surfaces to remove stubborn build-up.'],
      ]),
    },
    managed: {
      badge: 'A service, a system, peace of mind.',
      subtitle: 'A structured, hands-off service, so you never have to supervise the cleaning yourself.',
      items: teamManaged('space'),
    },
    faqs: qa([
      ['What does a deep clean include?', 'It covers floors, walls, surfaces, kitchens, bathrooms, fixtures and the hard-to-reach areas that regular cleaning often misses.'],
      ['How is deep cleaning different from regular cleaning?', 'Regular cleaning maintains a space. Deep cleaning is more thorough and removes built-up dirt, grease and dust from every corner.'],
      ['Do you provide your own cleaning products and equipment?', 'Yes. We bring all professional products and equipment, so there is nothing for you to supply.'],
      ['How long does a deep clean take?', 'It depends on the size and condition of the property. We confirm an estimated time with your quote.'],
      ['Can you deep clean homes and offices?', 'Yes. We deep clean homes, offices and commercial spaces of all sizes.'],
      ['How often should I book a deep clean?', 'Most customers book one or two a year, or before and after big events, moves or seasonal changes.'],
    ]),
  },

  /* 3 ─ WINDOW CLEANING */
  {
    ...base('window-cleaning'),
    name: 'Window Cleaning',
    heroTitle: 'Professional *Window Cleaning* in Limassol',
    heroText:
      'Restore the clarity of your windows with professional cleaning that removes dust, water marks, fingerprints, and everyday dirt.',
    heroCta: "Let's Talk!",
    heroBullets: ['Crystal-Clear Window Care', 'Professional Cleaning Equipment', 'Reliable Cleaning Team'],
    intro: {
      badge: 'Bring more light into your space',
      paragraphs: [
        "Crystal-clear windows make a huge difference in how your home or business looks and feels. Over time, dust, water stains, and dirt build up, making windows appear dull and blocking natural light. That's where WeClean4U comes in! Our professional Window Cleaning Service ensures streak-free, spotless windows, giving your space a brighter, fresher appearance inside and out.",
        "We use safe, effective cleaning techniques to remove dirt, grime, and smudges, restoring the clarity and shine of your glass. Whether it's for homes, offices, or commercial buildings, our expert team ensures a streak-free finish every time.",
      ],
      bullets: [
        'Interior and exterior window cleaning for a spotless shine',
        'Frame, sill, and track cleaning to remove built-up dust and dirt',
        'Glass stain and smudge removal for a crystal-clear finish',
        'Safe and effective cleaning solutions for all types of windows',
        'Hard-to-reach window cleaning with professional-grade tools',
      ],
      closing: 'Enjoy clearer views and brighter spaces with our expert window cleaning!',
      bookLine: '📅 Book your Window Cleaning today and let the sunshine in!',
      images: [photo('window-cleaning', 1), photo('window-cleaning', 2)],
    },
    problems: {
      badge: 'Do your windows need a professional clean?',
      subtitle: 'Dust, water marks, and everyday exposure can leave windows looking dull and prevent you from enjoying clearer views.',
      items: list([
        ['problems/dust', 'Dust & Dirt Build-Up', 'Remove accumulated dust and environmental dirt from glass surfaces.'],
        ['problems/drop', 'Water Marks', 'Target visible water spots and mineral residue left behind after drying.'],
        ['problems/hand', 'Fingerprints & Smudges', 'Clean away fingerprints, hand marks, and everyday smudges from windows.'],
        ['problems/streak', 'Streaky Glass', 'Reduce visible streaks and cleaning marks for a clearer glass finish.'],
        ['problems/frame', 'Dirty Frames & Edges', 'Refresh accessible window frames, edges, and surrounding surfaces affected by dirt.'],
      ]),
    },
    included: {
      badge: 'Complete window care',
      subtitle: 'A detailed cleaning service designed to refresh your glass, frames, and accessible window surfaces.',
      items: list([
        ['included/window', 'Glass Surface Cleaning', 'Remove dust, dirt, fingerprints, and everyday marks from window glass.'],
        ['included/drop', 'Stain & Water Mark Treatment', 'Target visible water spots, mineral deposits, and stubborn surface residue.'],
        ['included/frame', 'Frames & Edges Cleaning', 'Clean accessible window frames, edges, and surrounding areas where dirt collects.'],
        ['included/sparkle', 'Final Glass Finish', 'Finish with a clear, streak-free result across all cleaned windows.'],
      ]),
    },
    managed: {
      badge: 'More than a basic window clean',
      subtitle: managedSubtitle('window care'),
    },
    faqs: qa([
      ['How often should I have my windows professionally cleaned?', "Cleaning frequency depends on your property's location, weather exposure, surrounding environment, and how quickly dirt accumulates."],
      ['Do you clean both interior and exterior windows?', 'Yes. We clean accessible interior and exterior glass as part of the agreed service.'],
      ['Can you remove stubborn water marks from windows?', 'We treat visible water marks and mineral residue using suitable cleaning methods, with results depending on how long they have been there.'],
      ['Do you clean window frames as well?', 'Yes. Accessible frames, sills and tracks can be included so the whole window looks fresh.'],
      ['Can you clean large glass windows and sliding doors?', 'Yes. We clean large glass panels and sliding doors with professional tools for a streak-free finish.'],
      ['Do you provide cleaning for hard-to-reach windows?', 'Yes. We use professional-grade tools to safely reach accessible high or awkward windows.'],
      ['How long does professional window cleaning take?', 'It depends on the number and size of windows. We confirm an estimated time with your quote.'],
    ]),
  },

  /* 4 ─ CARPET CLEANING */
  {
    ...base('carpet-cleaning'),
    name: 'Carpet Cleaning',
    heroTitle: 'Professional *Carpet Cleaning* in Limassol Bring Your ~Carpets Back to Life~',
    heroText:
      'Remove embedded dirt, stains, dust, and allergens with professional carpet cleaning that leaves your space looking fresh and feeling clean.',
    heroCta: "Let's Talk!",
    heroBullets: ['Fast & Professional Service', 'Fresh, Clean Results'],
    intro: {
      badge: 'A deeper clean for your carpets',
      paragraphs: [
        "Carpets can make your home or office feel warm and comfortable, but over time, they collect dust, dirt, allergens, and stains that regular vacuuming can't remove. That's where WeClean4U comes in! Our professional Carpet Cleaning Service restores your carpets to their fresh, clean, and soft condition, using safe and effective deep-cleaning techniques.",
        "We use powerful cleaning equipment to extract embedded dirt, bacteria, and allergens, leaving your carpets hygienic, fresh-smelling, and looking like new. Whether it's a one-time deep clean or regular maintenance, we ensure your carpets stay spotless and long-lasting.",
      ],
      bullets: [
        'Deep steam cleaning to remove dirt and stains from carpet fibers',
        'Vacuuming and dust extraction to get rid of allergens and bacteria',
        'Stain and spot treatment for tough spills and marks',
        'Odour removal and deodorising for a fresh-smelling carpet',
        'Fast-drying process so your carpets are ready to use sooner',
      ],
      closing: 'A clean carpet means a healthier, fresher space! 🌿',
      bookLine: '📅 Book your Carpet Cleaning today and give your carpets a fresh start!',
      images: [photo('carpet-cleaning', 1), photo('carpet-cleaning', 2)],
    },
    problems: {
      badge: 'Is your carpet due for a deep clean?',
      subtitle: 'Daily use can leave carpets looking dull and holding onto dirt, stains, and unpleasant odours.',
      items: list([
        ['problems/dirt', 'Embedded Dirt', 'Remove dirt and dust trapped deep within carpet fibres.'],
        ['problems/stain', 'Stubborn Stains', 'Treat everyday spills, marks, and visible stains.'],
        ['problems/odour', 'Unpleasant Odours', 'Help refresh carpets affected by trapped odours.'],
        ['problems/allergy', 'Dust & Allergens', 'Remove built-up dust and allergens from your carpets.'],
        ['problems/dull', 'Dull Appearance', 'Revive tired-looking carpets and restore a cleaner appearance.'],
      ]),
    },
    included: {
      badge: 'A complete carpet clean',
      subtitle: 'A professional carpet cleaning service designed to refresh and revive your carpets.',
      items: list([
        ['included/inspect', 'Carpet Inspection', 'We assess your carpet type, condition, and areas that need extra attention.'],
        ['included/dirt', 'Deep Dirt Removal', 'Remove embedded dirt, dust, and build-up from deep within carpet fibres.'],
        ['included/drop', 'Stain Treatment', 'Target visible stains and marks using suitable cleaning methods.'],
        ['included/sparkle', 'Carpet Refresh', 'Leave your carpets fresh, clean, and revitalised.'],
      ]),
    },
    managed: {
      badge: 'More than a basic clean',
      subtitle: 'A reliable and professional service designed to give your carpets the attention they need.',
    },
    faqs: qa([
      ['How often should I have my carpets professionally cleaned?', 'The ideal frequency depends on foot traffic, pets, children, and the overall use of your space.'],
      ['Can you remove all carpet stains?', 'We treat visible stains with suitable methods. Results depend on the stain type, age and carpet material.'],
      ['How long does carpet cleaning take?', 'It depends on the size of the area and its condition. We confirm an estimated time with your quote.'],
      ['How long will my carpets take to dry?', 'Our fast-drying process usually leaves carpets ready to use within a few hours, depending on ventilation and carpet type.'],
      ['Do I need to remove furniture before the cleaning?', 'Small items should be moved if possible. Our team can move light furniture where needed.'],
      ['Are your cleaning products safe?', 'Yes. We use professional products that are suitable for carpets, homes and workplaces.'],
      ['Can you clean carpets in offices and commercial spaces?', 'Yes. We clean carpets in homes, offices and commercial properties.'],
    ]),
  },

  /* 5 ─ UPHOLSTERY & SOFA CLEANING */
  {
    ...base('upholstery-sofa-cleaning'),
    name: 'Upholstery & Sofa Cleaning',
    heroTitle: '*Sofa & Upholstery Cleaning* in Limassol',
    heroText:
      'Refresh your sofas and upholstered furniture with professional cleaning that tackles everyday dust, fabric stains, pet hair, and odours.',
    heroCta: "Let's Talk!",
    heroBullets: ['Professional Furniture Care', 'Fabric-Suitable Cleaning', 'Fresh & Cleaner Results'],
    intro: {
      badge: 'Give your furniture a fresh start',
      paragraphs: [
        "Over time, sofas, chairs, and other upholstered furniture collect dust, allergens, stains, and odours, making them look dull and feel less fresh. That's where WeClean4U comes in! Our Upholstery & Sofa Cleaning Service is designed to refresh, sanitise, and extend the life of your furniture, leaving it looking and feeling as good as new.",
        'Using safe, professional cleaning techniques, we remove deep-seated dirt, stains, and bacteria without damaging delicate fabrics. Whether it\u2019s your home, office, or commercial space, our expert team ensures your upholstery is clean, fresh, and inviting.',
      ],
      bullets: [
        'Deep fabric cleaning to remove dirt, dust, and allergens',
        'Stain and spot treatment for sofas, chairs, and cushions',
        'Odour removal to refresh and deodorise fabrics',
        'Gentle but effective cleaning methods suitable for all upholstery types',
        'Fabric protection treatment (optional) to extend the life of your furniture',
      ],
      closing: 'No need to replace your sofa—just refresh it with our expert cleaning!',
      bookLine: '📅 Book your Upholstery & Sofa Cleaning today and enjoy a fresh, clean home!',
      images: [photo('upholstery-sofa-cleaning', 1), photo('upholstery-sofa-cleaning', 2)],
    },
    problems: {
      badge: 'Does your sofa need professional care?',
      subtitle: 'Everyday use can leave furniture with stubborn marks, trapped dirt, and unwanted odours that regular cleaning often misses.',
      items: list([
        ['problems/drop', 'Food & Drink Spills', 'Remove visible marks and residue caused by accidental spills on sofas and chairs.'],
        ['problems/grease', 'Body Oils & Grease', 'Target accumulated oils and greasy marks from frequently used seating areas.'],
        ['problems/pet', 'Pet Hair & Dander', 'Remove loose pet hair and accumulated particles from upholstered furniture.'],
        ['problems/odour', 'Trapped Odours', 'Help refresh sofas affected by food spills, pets, and everyday use.'],
        ['problems/fabric', 'Fabric Discolouration', 'Refresh dull-looking upholstery affected by accumulated dirt and regular use.'],
      ]),
    },
    included: {
      badge: 'Complete sofa & upholstery care',
      subtitle: 'A careful cleaning process designed to refresh your sofas, chairs, and upholstered furniture.',
      items: list([
        ['included/inspect', 'Fabric Assessment', 'We check the upholstery material, condition, and cleaning requirements before starting.'],
        ['included/dust', 'Dust & Debris Removal', 'Remove loose dust, crumbs, pet hair, and debris from furniture surfaces.'],
        ['included/drop', 'Spot & Stain Treatment', 'Focus on visible spills, food marks, and problem areas using suitable cleaning methods.'],
        ['included/sofa', 'Deep Upholstery Cleaning', 'Clean fabric surfaces and leave your furniture fresher and cleaner.'],
      ]),
    },
    managed: {
      badge: 'More than a basic furniture clean',
      subtitle: 'Professional furniture care with attention to detail, suitable cleaning methods, and reliable service.',
    },
    faqs: qa([
      ['How often should I have my sofa professionally cleaned?', 'We recommend professional cleaning based on furniture usage, household conditions, pets, and visible dirt or stains.'],
      ['Can you remove stubborn stains from my sofa?', 'We treat visible stains using fabric-suitable methods. Results depend on the stain type, age and material.'],
      ['Which types of upholstered furniture can you clean?', 'Sofas, armchairs, dining chairs, cushions and other upholstered furniture in homes and offices.'],
      ['Are your cleaning methods suitable for delicate fabrics?', 'Yes. We check the fabric first and choose gentle methods that are suitable for it.'],
      ['How long does sofa cleaning take?', 'Most sofas take around one to two hours depending on size, fabric and condition.'],
      ['How long does it take for my sofa to dry?', 'Drying usually takes a few hours, depending on the fabric and ventilation in the room.'],
      ['Can upholstery cleaning help remove unpleasant odours?', 'Yes. Deep cleaning removes the dirt and residue that cause odours, leaving furniture fresher.'],
    ]),
  },

  /* 6 ─ AIR CONDITIONER CLEANING */
  {
    ...base('air-conditioner-cleaning'),
    name: 'Air Conditioner Cleaning',
    heroTitle: 'Professional *Air Conditioner Cleaning* in Limassol',
    heroText:
      'Keep your air conditioning system cleaner with professional cleaning that removes accumulated dust, dirt, and build-up from accessible components.',
    heroCta: "Let's Talk!",
    heroBullets: ['Cleaner Air Conditioning Units', 'Professional Cleaning Team', 'Fresh & Comfortable Spaces'],
    intro: {
      badge: 'Enjoy a fresher indoor space',
      paragraphs: [
        "Your air conditioner does more than just cool your space—it also collects dust, bacteria, and allergens over time, which can affect air quality and efficiency. That's why regular Air Conditioner Cleaning is essential! At WeClean4U, we provide a thorough and professional cleaning service to remove built-up dust, mould, and dirt, ensuring your AC runs smoothly and keeps your air fresh and healthy.",
        'By cleaning your filters, coils, and vents, we help your unit work more efficiently, reduce energy consumption, and extend its lifespan. Whether for homes, offices, or commercial properties, our expert team ensures a deep clean for healthier, cleaner air.',
      ],
      bullets: [
        'Filter cleaning to remove dust and allergens',
        'Coil and fan blade cleaning to improve efficiency',
        'Drain and vent sanitisation to prevent mould and bacteria buildup',
        'Exterior and interior unit dusting for a fresh and clean AC',
        'Performance check to ensure optimal cooling',
      ],
      closing: 'Breathe cleaner, fresher air with expert AC cleaning!',
      bookLine: '📅 Book your Air Conditioner Cleaning today and enjoy better air quality!',
      images: [photo('air-conditioner-cleaning', 1), photo('air-conditioner-cleaning', 2)],
    },
    problems: {
      badge: 'Does your AC unit need attention?',
      subtitle: 'Dust, dirt, and everyday use can leave air conditioning units dirty and reduce their overall cleanliness.',
      items: list([
        ['problems/dust', 'Dust Build-Up', 'Remove accumulated dust from accessible filters, vents, and surfaces.'],
        ['problems/filter', 'Clogged Filters', 'Clean accessible filters affected by everyday dust and airborne particles.'],
        ['problems/odour', 'Unpleasant Odours', 'Refresh AC units affected by accumulated dirt and unwanted smells.'],
        ['problems/air', 'Dirty Vents & Covers', 'Remove visible dust and grime from accessible vents and external covers.'],
        ['problems/airflow', 'Poor Airflow', 'Address dust build-up around accessible components that may restrict airflow.'],
      ]),
    },
    included: {
      badge: 'Complete AC care',
      subtitle: 'A careful cleaning service designed to refresh your air conditioning units and accessible components.',
      items: list([
        ['included/filter', 'Filter Cleaning', 'Clean accessible filters to remove accumulated dust and everyday particles.'],
        ['included/air', 'Vent & Cover Cleaning', 'Remove visible dust and dirt from accessible vents and external covers.'],
        ['included/unit', 'External Unit Cleaning', 'Wipe accessible exterior surfaces and remove accumulated dirt and debris.'],
        ['included/inspect', 'Final Inspection', 'Check the cleaned areas and leave your unit looking fresher and cleaner.'],
      ]),
    },
    managed: {
      badge: 'Professional cleaning you can rely on',
      subtitle: managedSubtitle('air conditioner care'),
    },
    faqs: qa([
      ['How often should I have my air conditioner cleaned?', 'Cleaning frequency depends on usage, surroundings, and dust levels. Regular inspection helps identify when your AC needs attention.'],
      ['What does your air conditioner cleaning service include?', 'We clean accessible filters, vents, covers and external surfaces, and check the cleaned areas at the end of the visit.'],
      ['Can you clean wall-mounted air conditioning units?', 'Yes. We clean wall-mounted units as well as other common types of air conditioning units.'],
      ['Does AC cleaning help improve airflow?', 'Removing dust from filters and vents helps air move more freely and keeps the unit working more efficiently.'],
      ['Do I need to switch off my air conditioner before cleaning?', 'Our team will switch the unit off safely before starting, so there is nothing you need to prepare.'],
      ['Do you provide air conditioner cleaning for offices and businesses?', 'Yes. We clean units in homes, offices and commercial properties.'],
      ['How can I book an air conditioner cleaning service?', 'Send us a message on WhatsApp or use the quote form. We reply within one hour.'],
    ]),
  },

  /* 7 ─ MATTRESS CLEANING */
  {
    ...base('mattress-cleaning'),
    name: 'Mattress Cleaning',
    heroTitle: '*Mattress Cleaning* in Limassol Enjoy a Fresher, ~Cleaner Night\u2019s Sleep~',
    heroText:
      'Refresh your mattress with professional cleaning that targets accumulated dust, everyday stains, sweat residue, and unpleasant odours.',
    heroCta: "Let's Talk!",
    heroBullets: ['Professional Mattress Care', 'Fresher Sleeping Environment', 'Reliable Cleaning Team'],
    intro: {
      badge: 'Sleep fresher, sleep better',
      paragraphs: [
        "Your mattress is one of the most used and least cleaned items in your home. Over time, it collects dust mites, sweat, bacteria, and allergens, which can affect your sleep quality and health. That's where WeClean4U comes in! Our Mattress Cleaning Service is designed to deep clean, sanitise, and refresh your mattress, ensuring a healthier and more comfortable sleeping environment.",
        "Using safe, professional techniques, we eliminate odours, stains, and allergens, leaving your mattress fresh, clean, and like new. Whether it's for homes, hotels, or rental properties, our expert team ensures a deep clean that improves both hygiene and comfort.",
      ],
      bullets: [
        'Deep vacuuming to extract dust, dirt, and allergens',
        'Stain removal treatment for sweat, spills, and other marks',
        'Odour neutralisation for a fresher, cleaner mattress',
        'Sanitisation and disinfection to eliminate bacteria and dust mites',
        'Drying process for a quick and hassle-free experience',
      ],
      closing: 'A clean mattress means better sleep and a healthier home!',
      bookLine: '📅 Book your Mattress Cleaning today and sleep fresh every night!',
      images: [photo('mattress-cleaning', 1), photo('mattress-cleaning', 2)],
    },
    problems: {
      badge: 'Is your mattress due for a deep clean?',
      subtitle: 'Everyday use can leave mattresses with hidden dirt, visible marks, and unwanted smells that regular bedding changes cannot remove.',
      items: list([
        ['problems/allergy', 'Dust & Allergens', 'Remove built-up dust and particles from the mattress surface.'],
        ['problems/drop', 'Sweat & Body Oils', 'Target visible marks and stains caused by regular sleeping and everyday use.'],
        ['problems/stain', 'Food & Drink Stains', 'Treat visible spills and stubborn marks affecting your mattress.'],
        ['problems/odour', 'Unpleasant Odours', 'Help refresh mattresses affected by sweat, spills, and everyday smells.'],
        ['problems/dull', 'Dull & Unfresh Surface', 'Refresh mattresses affected by accumulated dirt and regular use.'],
      ]),
    },
    included: {
      badge: 'Complete mattress care',
      subtitle: 'A careful cleaning process designed to refresh your mattress and improve its overall freshness.',
      items: list([
        ['included/inspect', 'Mattress Inspection', 'We assess the mattress material, condition, and areas requiring extra attention.'],
        ['included/dust', 'Dust & Debris Removal', 'Remove loose dust, surface debris, and accumulated particles from the mattress.'],
        ['included/drop', 'Stain & Spot Treatment', 'Target visible spills, sweat marks, and everyday stains using suitable cleaning methods.'],
        ['included/bed', 'Deep Mattress Cleaning', 'Clean the mattress surface and leave it fresher and cleaner.'],
      ]),
    },
    managed: {
      badge: 'More than a basic clean',
      subtitle: managedSubtitle('mattress care'),
    },
    faqs: qa([
      ['How often should I have my mattress professionally cleaned?', 'Cleaning frequency depends on usage, household conditions, pets, and visible dirt or stains. Regular inspection helps determine when professional cleaning is needed.'],
      ['Can you remove sweat stains from mattresses?', 'We treat visible sweat marks with suitable methods. Results depend on how long the stain has been there.'],
      ['Can mattress cleaning help remove unpleasant odours?', 'Yes. Deep cleaning removes the dirt and residue that cause odours, leaving the mattress fresher.'],
      ['Can you clean all types of mattresses?', 'We clean most common mattress types. We check the material first and choose a suitable method.'],
      ['How long does mattress cleaning take?', 'Most mattresses take around 30 to 60 minutes each, depending on size and condition.'],
      ['How long does a mattress take to dry?', 'Drying usually takes a few hours, depending on the mattress type and ventilation.'],
      ['Do I need to remove my bedsheets before cleaning?', 'Yes, please remove bedsheets and covers so we can clean the mattress surface directly.'],
    ]),
  },

  /* 8 ─ HIGH LEVEL CLEANING */
  {
    ...base('high-level-cleaning'),
    name: 'High Level Cleaning',
    heroTitle: 'Professional *High Level Cleaning* in Limassol',
    heroText:
      'Remove dust, dirt, and build-up from elevated and hard-to-reach areas with professional high level cleaning services.',
    heroCta: "Let's Talk!",
    heroBullets: ['Hard-to-Reach Area Cleaning', 'Professional Cleaning Team', 'Detailed Cleaning Results'],
    intro: {
      badge: 'A clean you can look up to',
      paragraphs: [
        "Some areas are hard to reach, but they still collect dust, dirt, and grime over time. That's where WeClean4U comes in! Our High-Level Cleaning Service is designed for ceilings, beams, vents, skylights, and other elevated surfaces that require specialised equipment and expertise to clean safely and effectively.",
        "Using professional tools and techniques, our expert cleaners remove dust, cobwebs, stains, and buildup from high areas, improving hygiene, air quality, and the overall appearance of your space. Whether it's for homes, offices, warehouses, or commercial buildings, we ensure a thorough clean, even in the hardest-to-reach places.",
      ],
      bullets: [
        'Ceiling, beam, and skylight cleaning to remove dust and cobwebs',
        'High walls, ledges, and air vent cleaning for improved air quality',
        'Lighting fixtures and signage cleaning to restore brightness',
        'Safe, specialised cleaning techniques for elevated areas',
        'Tailored solutions for offices, warehouses, and commercial spaces',
      ],
      closing: 'Keep your space clean and safe from top to bottom!',
      bookLine: '📅 Book your High-Level Cleaning today and let us handle the hard-to-reach areas!',
      images: [photo('high-level-cleaning', 1), photo('high-level-cleaning', 2)],
    },
    problems: {
      badge: 'Are you missing those hard-to-reach areas?',
      subtitle: 'Elevated spaces can easily collect dust, cobwebs, and debris that regular cleaning often overlooks.',
      items: list([
        ['problems/dust', 'High-Level Dust', 'Remove accumulated dust from elevated surfaces and overhead areas.'],
        ['problems/cobweb', 'Cobweb Build-Up', 'Clear cobwebs from ceilings, corners, and hard-to-reach spaces.'],
        ['problems/light', 'Dirty Light Fixtures', 'Refresh accessible light fittings affected by dust and dirt.'],
        ['problems/air', 'Dusty Vents & Beams', 'Remove visible dust from accessible vents, beams, and overhead structures.'],
        ['problems/ladder', 'Neglected High Areas', 'Address overlooked elevated surfaces to create a cleaner overall environment.'],
      ]),
    },
    included: {
      badge: 'A complete high-level clean',
      subtitle: 'A detailed cleaning service designed to refresh elevated surfaces and hard-to-reach areas.',
      items: list([
        ['included/ceiling', 'Ceiling & Corner Cleaning', 'Remove visible dust and cobwebs from accessible ceilings and corners.'],
        ['included/light', 'Light Fixture Cleaning', 'Clean accessible light fittings and remove accumulated dust.'],
        ['included/air', 'Vents & Beam Cleaning', 'Remove dust and debris from accessible vents, beams, and overhead surfaces.'],
        ['included/ladder', 'Elevated Surface Cleaning', 'Refresh accessible elevated areas for a cleaner overall appearance.'],
      ]),
    },
    managed: {
      badge: 'Professional cleaning you can rely on',
      subtitle: managedSubtitle('high level cleaning'),
    },
    faqs: qa([
      ['What areas are covered by high level cleaning?', 'We clean agreed accessible elevated areas such as ceilings, corners, light fixtures, vents, beams, and high shelves.'],
      ['Why is high level cleaning important?', 'Dust and cobwebs build up out of sight. Removing them improves hygiene, air quality and the overall look of your space.'],
      ['Do you provide high level cleaning for offices?', 'Yes. We clean offices, warehouses, shops and other commercial spaces as well as homes.'],
      ['Can you clean high ceilings and overhead fixtures?', 'Yes. We use professional equipment to safely reach accessible high ceilings and overhead fixtures.'],
      ['Do you bring the necessary cleaning equipment?', 'Yes. We bring all the professional tools and products needed, so you do not have to provide anything.'],
      ['How often should high level cleaning be done?', 'Most spaces benefit from high level cleaning once or twice a year, or more often in dusty environments.'],
      ['How can I book high level cleaning?', 'Send us a message on WhatsApp or use the quote form. We reply within one hour.'],
    ]),
  },

  /* 9 ─ END OF TENANCY CLEANING */
  {
    ...base('end-of-tenancy-cleaning'),
    name: 'End Of Tenancy Cleaning',
    heroTitle: 'Professional *End Of Tenancy Cleaning* in Limassol',
    heroText:
      'Get your property ready for its next occupants with detailed end of tenancy cleaning that tackles dirt, stains, and overlooked areas.',
    heroCta: "Let's Talk!",
    heroBullets: ['Detailed Property Cleaning', 'Move-Out Ready Spaces', 'Professional Cleaning Team'],
    intro: {
      badge: 'A fresh start for every property',
      paragraphs: [
        "Moving out can be stressful, and ensuring your place is spotless for the next tenant is essential—whether you're a tenant aiming to get your full deposit back or a landlord preparing for new occupants. That's where WeClean4U comes in! Our End of Tenancy Cleaning Service provides a thorough, top-to-bottom clean, ensuring the property is fresh, sanitised, and move-in ready.",
        'We follow a detailed checklist covering every corner, leaving no trace of dust, stains, or grime. From deep kitchen and bathroom cleaning to floor scrubbing and window washing, we handle it all so you can focus on your move with peace of mind.',
      ],
      bullets: [
        'Deep cleaning of all rooms, including walls, floors, and surfaces',
        'Kitchen deep clean, including oven, fridge, and cupboards',
        'Bathroom sanitisation, removing limescale, mould, and grime',
        'Window cleaning (interior) for a streak-free shine',
        'Dusting and vacuuming of carpets, furniture, and hard-to-reach areas',
        'Trash removal and final detailing for a move-in-ready space',
      ],
      closing: 'Moving out? Leave the cleaning to us and get your deposit back hassle-free!',
      bookLine: '📅 Book your End of Tenancy Cleaning today and move out stress-free!',
      images: [photo('end-of-tenancy-cleaning', 1), photo('end-of-tenancy-cleaning', 2)],
    },
    problems: {
      badge: 'Is your property ready for handover?',
      subtitle: 'Moving out can leave behind dirt, stains, and overlooked areas that need more than everyday cleaning.',
      items: list([
        ['problems/grease', 'Kitchen Grease', 'Remove built-up grease and food residue from kitchen surfaces and appliances.'],
        ['problems/bathroom', 'Bathroom Grime', 'Refresh bathrooms affected by soap residue, limescale, and everyday dirt.'],
        ['problems/cupboard', 'Dusty Cupboards', 'Remove accumulated dust and debris from accessible cupboards, drawers, and shelves.'],
        ['problems/floor', 'Stained Floors', 'Clean visible dirt, marks, and stains from suitable floor surfaces.'],
        ['problems/missed', 'Missed Details', 'Address overlooked corners, fixtures, and surfaces before property handover.'],
      ]),
    },
    included: {
      badge: 'A complete move-out clean',
      subtitle: 'A detailed cleaning service designed to leave your property fresh, clean, and ready for its next occupants.',
      items: list([
        ['included/kitchen', 'Kitchen Deep Cleaning', 'Clean accessible cupboards, worktops, sinks, and kitchen appliances.'],
        ['included/bathroom', 'Bathroom & Toilet Cleaning', 'Remove dirt, soap residue, and grime from bathroom surfaces and fixtures.'],
        ['included/living', 'Bedroom & Living Areas', 'Dust and clean accessible furniture, shelves, doors, and surfaces.'],
        ['included/floor', 'Floors & Windows', 'Vacuum and mop floors and clean accessible interior windows.'],
      ]),
    },
    managed: {
      badge: 'Professional cleaning you can rely on',
      subtitle: managedSubtitle('end of tenancy cleaning'),
    },
    faqs: qa([
      ['What does end of tenancy cleaning include?', 'It covers agreed areas such as kitchens, bathrooms, bedrooms, living spaces, accessible windows, and floors.'],
      ['When should I book end of tenancy cleaning?', 'Book once your belongings are out and before the final inspection, ideally a few days before handover.'],
      ['Do you clean kitchen appliances?', 'Yes. Accessible appliances such as the oven, fridge and hob are cleaned as part of the kitchen deep clean.'],
      ['Do you clean bathrooms and toilets?', 'Yes. We remove limescale, soap residue and grime from bathroom surfaces and fixtures.'],
      ['Do I need to empty the property before cleaning?', 'Yes. The property should be empty so we can clean every room, cupboard and surface properly.'],
      ['Can landlords and property managers book this service?', 'Yes. We work with tenants, landlords and property managers.'],
      ['How can I book end of tenancy cleaning in Limassol?', 'Send us a message on WhatsApp or use the quote form. We reply within one hour.'],
    ]),
  },

  /* 10 ─ DISINFECTION SERVICES */
  {
    ...base('disinfection-services'),
    name: 'Disinfection Services',
    shortName: 'Disinfection',
    hideInSlider: true,
    heroTitle: 'Professional *Disinfection Services* in Limassol',
    heroText:
      'Keep your home or workplace cleaner with professional disinfection services targeting high-touch surfaces and frequently used areas.',
    heroCta: "Let's Talk!",
    heroBullets: ['High-Touch Surface Disinfection', 'Professional Cleaning Team', 'Cleaner Indoor Environments'],
    intro: {
      badge: 'A cleaner space starts here',
      paragraphs: [
        "Everyday surfaces collect germs, dirt, and bacteria faster than we realise, especially in busy homes, offices, and shared spaces. That's where WeClean4U comes in! Our Disinfection Services are designed to treat frequently touched surfaces and commonly used areas, helping you maintain a cleaner and more hygienic environment.",
        'We use suitable disinfection products and careful methods to treat door handles, light switches, desks, bathrooms, kitchens, and other high-contact points. Whether it\u2019s your home, office, or commercial property, our expert team ensures every treated surface is left clean and fresh.',
      ],
      bullets: [
        'Disinfection of high-touch surfaces, including handles, switches, and rails',
        'Workspace disinfection for desks, tables, and shared office touchpoints',
        'Kitchen and bathroom disinfection of suitable surfaces and fixtures',
        'Treatment of commonly used indoor areas and shared spaces',
        'Careful application using suitable products for each surface',
      ],
      closing: 'A cleaner, more hygienic space for everyone who uses it!',
      bookLine: '📅 Book your Disinfection Service today and keep your space cleaner!',
      images: [photo('disinfection-services', 1), photo('disinfection-services', 2)],
    },
    problems: {
      badge: 'Do your shared spaces need extra care?',
      subtitle: 'Frequently touched surfaces and shared spaces can collect germs, dirt, and everyday contaminants.',
      items: list([
        ['problems/hand', 'High-Touch Surfaces', 'Address frequently touched handles, switches, and commonly used points.'],
        ['problems/desk', 'Shared Workspaces', 'Keep shared desks, tables, and office touchpoints cleaner.'],
        ['problems/bathroom', 'Bathroom Touchpoints', 'Focus on taps, flush buttons, handles, and frequently used bathroom surfaces.'],
        ['problems/kitchen', 'Kitchen Contact Areas', 'Clean and disinfect suitable countertops, handles, and shared kitchen surfaces.'],
        ['problems/warning', 'Frequently Used Areas', 'Give extra attention to common spaces and everyday contact points.'],
      ]),
    },
    included: {
      badge: 'A more hygienic space',
      subtitle: 'A careful disinfection service designed to treat frequently touched surfaces and commonly used areas.',
      items: list([
        ['included/hand', 'High-Touch Surface Treatment', 'Disinfect suitable door handles, switches, and frequently touched points.'],
        ['included/desk', 'Workspace Disinfection', 'Treat accessible desks, tables, and shared office touchpoints.'],
        ['included/kitchen', 'Kitchen & Bathroom Areas', 'Disinfect suitable surfaces in kitchens, bathrooms, and shared facilities.'],
        ['included/living', 'Common Area Care', 'Focus on frequently used indoor spaces and everyday contact points.'],
      ]),
    },
    managed: {
      badge: 'Professional cleaning you can rely on',
      subtitle: managedSubtitle('disinfection'),
    },
    faqs: qa([
      ['What does your disinfection service include?', 'Our service focuses on suitable high-touch surfaces, shared areas, workspaces, and commonly used touchpoints.'],
      ['Which areas can be disinfected?', 'Homes, offices, shared workspaces, kitchens, bathrooms and other commonly used indoor areas.'],
      ['What products do you use for disinfection?', 'We use professional disinfection products that are suitable for the surfaces being treated.'],
      ['How often should disinfection services be arranged?', 'It depends on how busy the space is. Many customers arrange a regular schedule for offices and shared areas.'],
      ['Do you provide disinfection for offices and commercial properties?', 'Yes. We disinfect offices, shops and other commercial properties as well as homes.'],
      ['Is the property safe to use immediately after disinfection?', 'We follow product guidance and tell you when the area is ready to use again.'],
      ['How can I book disinfection services in Limassol?', 'Send us a message on WhatsApp or use the quote form. We reply within one hour.'],
    ]),
  },

  /* 11 ─ AFTER BUILDERS CLEANING */
  {
    ...base('after-builders-cleaning'),
    name: 'After Builders Cleaning',
    heroTitle: 'Professional *After Builders Cleaning* in Limassol',
    heroText:
      'Remove post-construction dust, dirt, and renovation residue with professional cleaning that gets your property ready to enjoy.',
    heroCta: "Let's Talk!",
    heroBullets: ['Post-Renovation Cleaning', 'Dust & Residue Removal', 'Professional Cleaning Team'],
    intro: {
      badge: 'A fresh start after renovation',
      paragraphs: [
        "Renovations and construction projects leave behind more than just a fresh new look—they also create dust, dirt, debris, and stubborn messes that need extra attention. That's where WeClean4U comes in! Our After Builders Cleaning Service ensures your space is spotless, safe, and ready to enjoy.",
        'We go beyond regular cleaning to remove construction dust, paint splatters, and leftover materials, giving your home or business a fresh, polished finish.',
      ],
      bullets: [
        'Dust and debris removal from all surfaces, including hard-to-reach areas',
        'Deep floor cleaning – mopping, scrubbing, and stain removal for tiles, wood, and carpets',
        'Wall and door washing – removing paint splashes, plaster dust, and smudges',
        'Window and glass cleaning – streak-free shine for a perfect finish',
        'Sanitising kitchens and bathrooms – ensuring a clean and hygienic space',
        'Final detailing – wiping down skirting boards, switches, light fixtures, and more',
      ],
      closing: 'No stress, no mess—just a fresh, clean space, ready to use!',
      bookLine: '📅 Book your After Builders Cleaning today and let us handle the cleanup while you enjoy your newly transformed space!',
      images: [photo('after-builders-cleaning', 1), photo('after-builders-cleaning', 2)],
    },
    problems: {
      badge: 'Is your property ready after construction?',
      subtitle: 'Construction and renovation work can leave behind stubborn dust, residue, and mess that ordinary cleaning may not fully address.',
      items: list([
        ['problems/dust', 'Construction Dust', 'Remove fine dust settled on floors, furniture, and accessible surfaces.'],
        ['problems/paint', 'Paint & Plaster Marks', 'Address suitable paint splashes, plaster residue, and surface marks.'],
        ['problems/window', 'Window Residue', 'Clean accessible glass surfaces affected by dust, marks, and renovation residue.'],
        ['problems/floor', 'Floor Build-Up', 'Remove construction dust and dirt from suitable floor surfaces.'],
        ['problems/bin', 'Leftover Debris', 'Clear small, accessible cleaning waste and debris after renovation.'],
      ]),
    },
    included: {
      badge: 'A complete post-construction clean',
      subtitle: 'A detailed cleaning service designed to remove renovation dust and refresh your property after building work.',
      items: list([
        ['included/dust', 'Dust & Surface Cleaning', 'Remove settled construction dust from accessible floors, furniture, shelves, and fittings.'],
        ['included/floor', 'Floor & Corner Cleaning', 'Clean accessible floors, skirting boards, and corners affected by building dust.'],
        ['included/window', 'Windows & Glass Cleaning', 'Clean accessible windows, glass surfaces, and frames to remove dust and suitable residue.'],
        ['included/tools', 'Fixtures & Fittings', 'Wipe accessible fixtures and installed fittings affected by renovation dust.'],
      ]),
    },
    managed: {
      badge: 'Professional cleaning you can rely on',
      subtitle: managedSubtitle('after builders cleaning'),
    },
    faqs: qa([
      ['What does after builders cleaning include?', 'It includes cleaning accessible construction dust, floors, windows, fixtures, surfaces, and suitable renovation residue.'],
      ['When should I book after builders cleaning?', 'Book once the building work is finished and the builders have removed their tools and large waste.'],
      ['Can you remove paint and plaster marks?', 'We treat suitable paint splashes and plaster residue. Results depend on the surface and how long the marks have been there.'],
      ['Do you clean windows after renovation?', 'Yes. We clean accessible windows, glass and frames to remove dust and suitable residue.'],
      ['Do you provide after builders cleaning for offices and commercial properties?', 'Yes. We clean homes, offices, shops and other commercial properties after building work.'],
      ['How long does after builders cleaning take?', 'It depends on the size of the property and how much dust the work left behind. We confirm an estimate with your quote.'],
      ['Do I need to remove construction waste before the cleaning?', 'Yes. Large construction waste should be removed first so we can focus on cleaning.'],
    ]),
  },

  /* 12 ─ HOLIDAY RENTAL CLEANING */
  {
    ...base('holiday-rental-cleaning'),
    name: 'Holiday Rental Cleaning',
    heroTitle: 'Holiday Rental Cleaning Services in Limassol',
    heroText:
      'Keep your holiday rental spotless and welcoming with professional cleaning between guest stays, helping you prepare for every new arrival.',
    heroCta: "Let's Talk!",
    heroBullets: ['Guest-Ready Cleaning', 'Fresh & Welcoming Spaces', 'Flexible Cleaning Appointments'],
    intro: {
      badge: 'A fresh welcome for every guest',
      paragraphs: [
        "When it comes to holiday rentals, cleanliness is everything! Guests expect a fresh, spotless, and welcoming space from the moment they arrive. At WeClean4U, we provide a professional Holiday Rental Cleaning Service to ensure your property is pristine, guest-ready, and hygienic after every stay.",
        'Our expert cleaners handle everything from deep cleaning bathrooms and kitchens to freshening up bedrooms and living spaces, so your guests enjoy a perfect first impression. Whether you manage an Airbnb, short-term rental, or holiday villa, we guarantee a high standard of cleanliness that meets guest expectations.',
      ],
      bullets: [
        'Full deep cleaning of all rooms to remove dust, dirt, and stains',
        'Bathroom and kitchen sanitisation to maintain hygiene standards',
        'Fresh bed linen and towel change for a welcoming guest experience',
        'Floor cleaning, dusting, and vacuuming for a spotless look',
        'Final checks and detailing to ensure everything is guest-ready',
      ],
      closing: 'A clean holiday rental means happier guests and better reviews!',
      bookLine: '📅 Book your Holiday Rental Cleaning today and keep your guests coming back!',
      images: [photo('holiday-rental-cleaning', 1), photo('holiday-rental-cleaning', 2)],
    },
    problems: {
      badge: 'Is your property ready for the next guest?',
      subtitle: 'Frequent guest turnover can leave holiday rentals untidy, making it difficult to maintain a consistently welcoming space.',
      items: list([
        ['problems/bed', 'Untidy Guest Rooms', 'Refresh bedrooms and living spaces after guest checkouts.'],
        ['problems/bathroom', 'Used Bathrooms', 'Remove everyday dirt and refresh frequently used bathroom surfaces.'],
        ['problems/kitchen', 'Kitchen Mess', 'Clean kitchen surfaces, sinks, and accessible appliance exteriors.'],
        ['problems/dust', 'Dust & Floor Dirt', 'Remove accumulated dust, crumbs, and dirt from accessible surfaces and floors.'],
        ['problems/clock', 'Last-Minute Turnovers', 'Prepare your property for the next arrival with an organised cleaning service.'],
      ]),
    },
    included: {
      badge: 'A complete guest-ready clean',
      subtitle: 'A detailed cleaning service designed to refresh your rental property between guest stays.',
      items: list([
        ['included/bed', 'Bedroom & Living Area Cleaning', 'Dust accessible surfaces, tidy guest areas, and refresh bedrooms and living spaces.'],
        ['included/bathroom', 'Bathroom & Toilet Cleaning', 'Clean sinks, toilets, showers, mirrors, and frequently used bathroom surfaces.'],
        ['included/kitchen', 'Kitchen Cleaning', 'Wipe countertops, sinks, cupboard exteriors, and accessible appliance surfaces.'],
        ['included/floor', 'Floors & Final Checks', 'Vacuum and mop floors and complete everyday tidying checks before the next arrival.'],
      ]),
    },
    managed: {
      badge: 'Reliable cleaning for every guest turnover',
      subtitle: managedSubtitle('holiday rental cleaning'),
    },
    faqs: qa([
      ['What does holiday rental cleaning include?', 'Our service includes bedroom, bathroom, kitchen, living area, and floor cleaning, along with general tidying and everyday waste removal.'],
      ['Do you clean holiday apartments between guest stays?', 'Yes. We clean apartments, villas and other short-term rentals between guest stays.'],
      ['Can I arrange cleaning after every guest checkout?', 'Yes. We can set up a cleaning schedule that follows your booking calendar.'],
      ['Do you provide linen and towel changes?', 'Yes. We can change bed linen and towels so each guest arrives to a fresh, welcoming space.'],
      ['How long does holiday rental cleaning take?', 'It depends on the size of the property. We confirm an estimated time with your quote.'],
      ['Can I arrange cleaning on short notice?', 'We do our best to accommodate short-notice turnovers. Contact us on WhatsApp for same-day availability.'],
      ['How can I book holiday rental cleaning in Limassol?', 'Send us a message on WhatsApp or use the quote form. We reply within one hour.'],
    ]),
  },

  /* 13 ─ YACHT CLEANING */
  {
    ...base('yacht-cleaning'),
    name: 'Yacht Cleaning',
    heroTitle: 'Professional *Yacht Cleaning* Services in Limassol',
    heroText:
      'Keep your yacht fresh and presentable with professional cleaning that removes salt residue, dirt, and everyday build-up.',
    heroCta: "Let's Talk!",
    heroBullets: ['Professional Yacht Care', 'Interior & Exterior Cleaning', 'Detailed Cleaning Service'],
    intro: {
      badge: 'Expert care for your vessel',
      paragraphs: [
        "Owning a yacht is all about luxury and relaxation, but keeping it clean and well-maintained can be a challenge. Yachts are exposed to salt, humidity, and daily wear, leading to dirt buildup, water stains, and upholstery damage. That's where WeClean4U comes in! Our Yacht Cleaning Service ensures your vessel is spotless, fresh, and ready for your next adventure.",
        'We provide a detailed deep cleaning of both interior and exterior areas, using marine-safe cleaning products that protect surfaces and fabrics while removing salt deposits, mould, and stains. Whether you need a one-time refresh or routine maintenance, our expert team ensures your yacht remains in pristine condition.',
      ],
      bullets: [
        'Exterior hull and deck cleaning to remove salt buildup and water stains',
        'Interior deep cleaning, including cabins, lounges, and kitchens',
        'Upholstery and carpet cleaning for freshness and longevity',
        'Glass and stainless steel polishing for a sleek, spotless finish',
        'Full sanitisation of high-touch areas to maintain hygiene',
      ],
      closing: "Enjoy your yacht without the hassle—we'll take care of the cleaning!",
      bookLine: '📅 Book your Yacht Cleaning today and set sail with a spotless vessel!',
      images: [photo('yacht-cleaning', 1), photo('yacht-cleaning', 2)],
    },
    problems: {
      badge: 'Does your yacht need professional care?',
      subtitle: 'Constant exposure to water, sunlight, and everyday use can leave your yacht looking dirty and less presentable.',
      items: list([
        ['problems/boat', 'Salt Residue Build-Up', 'Remove visible salt deposits and residue from suitable yacht surfaces.'],
        ['problems/dirt', 'Deck Dirt & Grime', 'Clean accumulated dirt, marks, and grime from accessible deck areas.'],
        ['problems/drop', 'Water Marks & Stains', 'Treat visible water marks and suitable surface stains.'],
        ['problems/dust', 'Dusty Interior Spaces', 'Refresh cabins, seating areas, and interior surfaces affected by dust and dirt.'],
        ['problems/window', 'Dull Glass & Windows', 'Clean accessible glass, windows, and glass surfaces for a clearer appearance.'],
      ]),
    },
    included: {
      badge: 'Complete yacht care',
      subtitle: "A detailed cleaning service designed to refresh your yacht's interior and accessible exterior surfaces.",
      items: list([
        ['included/boat', 'Deck & Exterior Cleaning', 'Remove visible dirt, salt residue, and everyday grime from suitable deck surfaces.'],
        ['included/bed', 'Interior Cabin Cleaning', 'Clean accessible cabin surfaces, furniture, and interior living spaces.'],
        ['included/sofa', 'Seating & Upholstery Care', 'Refresh suitable seating and upholstery surfaces by removing accumulated dust and dirt.'],
        ['included/window', 'Glass & Surface Cleaning', 'Clean accessible glass, windows, and surrounding surfaces.'],
      ]),
    },
    managed: {
      badge: 'Reliable yacht care you can trust',
      subtitle: managedSubtitle('yacht cleaning'),
    },
    faqs: qa([
      ['What does yacht cleaning include?', 'Our service can include accessible deck surfaces, interior cabins, seating areas, windows, and other agreed cleaning areas.'],
      ['Do you clean both the interior and exterior of yachts?', 'Yes. We clean accessible interior and exterior areas as agreed with you.'],
      ['Can you remove salt residue from yacht surfaces?', 'Yes. We remove visible salt deposits and residue from suitable surfaces using marine-safe products.'],
      ['Do you clean yacht seating and upholstery?', 'Yes. We refresh suitable seating and upholstery by removing accumulated dust and dirt.'],
      ['Can you clean yachts of different sizes?', 'Yes. We clean yachts of different sizes and adjust the team and time to suit.'],
      ['How long does yacht cleaning take?', 'It depends on the size and condition of the yacht. We confirm an estimated time with your quote.'],
      ['How can I book yacht cleaning in Limassol?', 'Send us a message on WhatsApp or use the quote form. We reply within one hour.'],
    ]),
  },
];