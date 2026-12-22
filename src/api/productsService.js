import client from './client'
import { apiSorts, toCategory, toProduct } from './productsAdapter'
export const PAGE_SIZE = 12

function toList(data) {
  return { products: data.products.map(toProduct), total: data.total }
}

// The API sorts by the price before the discount, so we sort by our own price here
const priceSorts = {
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
}

// query is the part after "?" in our address, such as "category=laptops&page=2"
export async function getProducts(query = '') {
  const params = new URLSearchParams(query)
  const q = params.get('q')?.trim()
  const category = params.get('category')
  const sort = params.get('sort')
  const page = Math.max(1, parseInt(params.get('page'), 10) || 1)

  let path = '/products'
  if (q) path = '/products/search'
  else if (category) path = `/products/category/${encodeURIComponent(category)}`

  const skip = (page - 1) * PAGE_SIZE
  const search = q || undefined

  if (priceSorts[sort]) {
    const res = await client.get(path, { params: { q: search, limit: 0 } }) // 0 = all
    const { products, total } = toList(res.data)
    const sorted = products.toSorted(priceSorts[sort])
    return { products: sorted.slice(skip, skip + PAGE_SIZE), total, page }
  }

  const res = await client.get(path, {
    params: { q: search, limit: PAGE_SIZE, skip, ...(apiSorts[sort] ?? apiSorts.newest) },
  })
  return { ...toList(res.data), page }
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

