
import type { ProductItem } from './types';

export const demoStore = {
  name: 'ATELIER / OBJECTS',
  slug: 'atelier-objects',
  bio: 'Considered objects for everyday living.',
  logoUrl: '',
  primaryColor: '#171717',
  accentColor: '#c6a76b'
};

export const demoProducts: ProductItem[] = [
  {
    id: 'p1',
    title: 'Sculpted Vessel',
    price: 2490,
    compareAtPrice: 3200,
    image: '/images/luxury/vessel.jpg',
    category: 'Objects',
    stock: 8,
    variants: ['Sand', 'Charcoal'],
    description: 'A sculptural everyday vessel with a quiet, tactile finish.'
  },
  {
    id: 'p2',
    title: 'Everyday Tote',
    price: 1890,
    image: '/images/luxury/tote.jpg',
    category: 'Accessories',
    stock: 12,
    variants: ['Natural', 'Black'],
    description: 'A considered carry-all designed for daily use.'
  },
  {
    id: 'p3',
    title: 'Studio Candle',
    price: 1290,
    compareAtPrice: 1590,
    image: '/images/luxury/candle.jpg',
    category: 'Home',
    stock: 0,
    description: 'A warm, atmospheric addition to slow evenings.'
  },
  {
    id: 'p4',
    title: 'Form Study No. 02',
    price: 3490,
    image: '/images/luxury/form.jpg',
    category: 'Objects',
    stock: 5,
    variants: ['Small', 'Large'],
    description: 'An expressive form made to stand on its own.'
  }
];

export const demoCategories = ['All', 'Objects', 'Accessories', 'Home'];
