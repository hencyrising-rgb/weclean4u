import type { Product } from './types';

const p = (slug: string, name: string, category: string, price: number, description: string): Product => ({
  slug, name, category, price, description, image: `/images/products/${slug}.png`,
});

export const products: Product[] = [
  // Row 1
  p(
    'abs-centerfeed-paper-dispenser-elegance',
    'ABS Centerfeed Paper Dispensers. Elegance Line',
    'Dispensers',
    52,
    'Centerfeed paper dispenser of the Elegance Line, made of high-grade ABS. Compact, robust, and anti-vandalism design ideal for commercial kitchens, washrooms, and high-traffic premises.'
  ),
  p(
    'abs-soap-dispenser-elegance',
    'ABS Soap Dispensers Elegance Line',
    'Dispensers',
    52,
    'Soap dispenser of the Elegance Line, made of resistant ABS. Easy to refill and clean.'
  ),
  p(
    'abs-soap-dispenser-paris',
    'ABS Soap Dispensers. París Line',
    'Dispensers',
    42,
    'Soap dispenser of the París Line with a modern, compact design.'
  ),

  // Row 2
  p(
    'abs-toilet-paper-dispenser-elegance',
    'ABS Toilet Paper Dispensers Elegance Line',
    'Dispensers',
    52,
    'Jumbo toilet paper dispenser with anti-vandalism features. Ideal for toilets with high and intense traffic.'
  ),
  p(
    'abs-towel-paper-dispenser-elegance',
    'ABS Towel Paper Dispenser. Elegance Line',
    'Dispensers',
    45,
    'Paper towel dispenser from the Elegance Line, made of durable ABS material for commercial washrooms.'
  ),
  p(
    'alokozay-facial-tissues-150-sheets',
    'Alokozay Extremely Soft Facial Tissues 150 Sheets X 2 ply',
    'Dispensers',
    1.4,
    'Extremely soft 2-ply facial tissues, 150 sheets per box.'
  ),

  // Row 3
  p(
    'anchor-safe-lift-truck-mats',
    'Anchor Safe Lift Truck Mats',
    'Anchor Safe Lift Truck Mats',
    52,
    'Heavy-duty anti-slip mats for warehouses and lift-truck areas.'
  ),
  p(
    'black-garbage-bags',
    'Black Garbage Bags',
    'Garbage Plastic Bags',
    1.9,
    'Strong black garbage bags for everyday commercial use.'
  ),
  p(
    'blue-garbage-bags',
    'Blue Garbage Bags',
    'Garbage Plastic Bags',
    2,
    'Strong blue drawstring garbage bags.'
  ),

  // Row 4 (repeated products shown in screenshot)
  p(
    'abs-toilet-paper-dispenser-elegance-2',
    'ABS Toilet Paper Dispensers Elegance Line',
    'Dispensers',
    52,
    'Jumbo toilet paper dispenser with anti-vandalism features. Ideal for toilets with high and intense traffic.'
  ),
  p(
    'abs-towel-paper-dispenser-elegance-2',
    'ABS Towel Paper Dispenser. Elegance Line',
    'Dispensers',
    45,
    'Paper towel dispenser from the Elegance Line, made of durable ABS material for commercial washrooms.'
  ),
  p(
    'alokozay-facial-tissues-150-sheets-2',
    'Alokozay Extremely Soft Facial Tissues 150 Sheets X 2 ply',
    'Dispensers',
    1.4,
    'Extremely soft 2-ply facial tissues, 150 sheets per box.'
  ),
];

export const getProduct = (slug: string) => products.find((x) => x.slug === slug);
