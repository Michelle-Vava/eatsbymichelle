import ramen from '../assets/web/IMG_1613-800.webp';
import biryani from '../assets/web/IMG_1591-800.webp';
import shrimpBoil from '../assets/web/IMG_0429-800.webp';
import steak from '../assets/web/IMG_0840-800.webp';
import glazedChicken from '../assets/web/IMG_2157-800.webp';
import curry from '../assets/web/IMG_1047-800.webp';
import kofta from '../assets/web/IMG_0971-800.webp';
import peachSalad from '../assets/web/IMG_8213-800.webp';
import burgers from '../assets/web/IMG_8385-800.webp';
import udon from '../assets/web/IMG_8705-800.webp';
import pasta from '../assets/web/6c365071-95c3-4f2e-8dd7-a9fbad38ad47-800.webp';
import steakBowl from '../assets/web/IMG_1592-800.webp';

export type Photo = { src: string; alt: string; w: number; h: number };

// Captions describe what is in each photo. Rename any of them to the real dish name.
export const photos: Photo[] = [
  { src: biryani, alt: 'Biryani topped with crispy fried onions and coriander', w: 800, h: 600 },
  { src: ramen, alt: 'Sliced steak over ramen with a jammy egg and spring onions', w: 800, h: 1067 },
  { src: shrimpBoil, alt: 'Shrimp and corn in a buttery seasoned sauce', w: 800, h: 600 },
  { src: curry, alt: 'Curry with rice and flaky roti', w: 800, h: 1067 },
  { src: glazedChicken, alt: 'Sticky glazed chicken over fried rice', w: 800, h: 600 },
  { src: peachSalad, alt: 'Salad with charred peaches, prosciutto and feta', w: 800, h: 1067 },
  { src: steak, alt: 'Sliced seared steak with fresh herbs', w: 800, h: 600 },
  { src: pasta, alt: 'Chicken and seafood pasta in tomato sauce', w: 800, h: 1067 },
  { src: kofta, alt: 'Spiced kofta with vermicelli rice', w: 800, h: 600 },
  { src: burgers, alt: 'Beef and cheese burgers', w: 800, h: 1067 },
  { src: udon, alt: 'Beef udon noodles with sesame and spring onions', w: 800, h: 600 },
  { src: steakBowl, alt: 'Steak bowl with coriander and lime', w: 800, h: 600 },
];
