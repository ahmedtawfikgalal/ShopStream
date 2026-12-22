// Every product gets these
export const defaultExtras = {
  badge: null,
  colors: [],
  inTheBox: ['Product', 'Quick start card'],
  questions: [
    { question: 'Can I return it?', answer: 'See the return policy in Specifications.' },
    { question: 'Is shipping free?', answer: 'Yes, shipping is free on every order.' },
  ],
  downloads: ['User guide (PDF)'],
}

// Only some products, matched by id
export const productExtras = {
  1: { badge: 'Best seller' },
  6: { badge: 'Pro choice' },
}

export const NEW_SINCE = '2026-06-01'

export const homeCategories = [
  { title: 'Computing', text: 'Work and play without limits.', slug: 'laptops', image: '/images/home/computing.jpg' },
  { title: 'Wearables', slug: 'mens-watches', image: '/images/home/wearables.jpg' },
  { title: 'Audio', slug: 'mobile-accessories', image: '/images/home/audio.jpg' },
  { title: 'Home Theater', slug: 'home-decoration', image: '/images/home/home-theater.jpg' },
]