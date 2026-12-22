import client from './client'
import { toCategory, toProduct } from './productsAdapter'
export const PAGE_SIZE = 12

function toList(data) {
  return { products: data.products.map(toProduct), total: data.total }
}

// query is the part after "?" in our address, such as "category=laptops&page=2"
export async function getProducts(query = '') {
  const params = new URLSearchParams(query)
    const q = params.get('q')?.trim()
  const category = params.get('category')
  const page = Math.max(1, parseInt(params.get('page'), 10) || 1)

  let path = '/products'
  if (q) path = '/products/search'
  else if (category) path = `/products/category/${encodeURIComponent(category)}`

  const res = await client.get(path, {
    params: { q: q || undefined, limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE },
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