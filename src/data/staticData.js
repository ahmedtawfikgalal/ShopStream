import { FiActivity, FiGrid, FiHome, FiMonitor, FiShoppingBag, FiStar } from 'react-icons/fi'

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

export const popularCategories = [
  { label: 'Electronics', to: '/products?category=electronics', icon: FiMonitor },
  { label: 'Fashion', to: '/products?category=fashion', icon: FiShoppingBag },
  { label: 'Home', to: '/products?category=home-living', icon: FiHome },
  { label: 'Sports', to: '/products?category=sports-vehicles', icon: FiActivity },
  { label: 'Beauty', to: '/products?category=beauty-care', icon: FiStar },
  { label: 'All Shop', to: '/products', icon: FiGrid },
]

// Big shop categories -> small API categories
export const categoryGroups = [
  {
    value: 'electronics',
    label: 'Electronics',
    slugs: ['laptops', 'smartphones', 'tablets', 'mobile-accessories'],
  },
  {
    value: 'fashion',
    label: 'Fashion',
    slugs: [
      'mens-shirts', 'mens-shoes', 'mens-watches', 'sunglasses', 'tops', 'womens-bags',
      'womens-dresses', 'womens-jewellery', 'womens-shoes', 'womens-watches',
    ],
  },
  {
    value: 'home-living',
    label: 'Home & Living',
    slugs: ['furniture', 'home-decoration', 'kitchen-accessories'],
  },
  { value: 'beauty-care', label: 'Beauty', slugs: ['beauty', 'fragrances', 'skin-care'] },
  {
    value: 'sports-vehicles',
    label: 'Sports & Vehicles',
    slugs: ['sports-accessories', 'motorcycle', 'vehicle'],
  },
  { value: 'groceries', label: 'Groceries', slugs: ['groceries'] },
]