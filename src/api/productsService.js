import client from './client'
import { categoryGroups } from '../data/staticData'
import { apiSorts, brandFields, toCategory, toProduct } from './productsAdapter'

export const PAGE_SIZE = 12

function toList(data) {
  return { products: data.products.map(toProduct), total: data.total }
}

// The API sorts by the price before the discount, so we sort by our own price here
const priceSorts = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
}

// "electronics,sunglasses" -> all the API categories inside them
function toSlugs(category) {
  const names = category ? category.split(',') : []
  return names.flatMap((name) => categoryGroups.find((g) => g.value === name)?.slugs ?? [name])
}

// query is the part after "?" in our address, such as "category=laptops&page=2"
export async function getProducts(query = '') {
  const params = new URLSearchParams(query)
  const q = params.get('q')?.trim()
  const slugs = toSlugs(params.get('category'))
  const maxPrice = Number(params.get('maxPrice'))
  const minRating = Number(params.get('rating'))
  const brand = params.get('brand')
  const sort = params.get('sort')
  const page = Math.max(1, parseInt(params.get('page'), 10) || 1)
  const skip = (page - 1) * PAGE_SIZE

  // The API can do one of these: a search, or one category
  let path = '/products'
  if (q) path = '/products/search'
  else if (slugs.length === 1) path = `/products/category/${encodeURIComponent(slugs[0])}`

  const apiCantDoIt =
    priceSorts[sort] || maxPrice || minRating || brand || slugs.length > (q ? 0 : 1)

  const res = await client.get(path, {
    params: {
      q: q || undefined,
      limit: apiCantDoIt ? 0 : PAGE_SIZE, // 0 = all
      skip: apiCantDoIt ? 0 : skip,
      ...(apiSorts[sort] ?? apiSorts.newest),
    },
  })
  const list = toList(res.data)
  if (!apiCantDoIt) return { ...list, page }

  const found = list.products.filter(
    (p) =>
      (slugs.length === 0 || slugs.includes(p.category)) &&
      (!maxPrice || p.price <= maxPrice) &&
      (!minRating || Number(p.rating.toFixed(1)) >= minRating) && // the rating on the card
      (!brand || p.brand === brand),
  )
  if (priceSorts[sort]) found.sort(priceSorts[sort])

  return { products: found.slice(skip, skip + PAGE_SIZE), total: found.length, page }
}

// Brand names inside the chosen categories
export async function getBrands(category) {
  const slugs = toSlugs(category)
  const res = await client.get('/products', { params: { limit: 0, select: brandFields } })
  const brands = toList(res.data)
    .products.filter((p) => p.brand && (slugs.length === 0 || slugs.includes(p.category)))
    .map((p) => p.brand)
  return [...new Set(brands)].sort()
}


export async function getProductsByCategory(category, { limit = 12 } = {}) {
  const res = await client.get(`/products/category/${category}`, { params: { limit } })
  return toList(res.data)
}

export async function getProduct(id) {
  const res = await client.get(`/products/${id}`)
  return toProduct(res.data)
}

export async function getCategories() {
  const res = await client.get('/products/categories')
  return res.data.map(toCategory)
}

