import client from './client'
import { toCategory, toProduct } from './productsAdapter'

function toList(data) {
  return { products: data.products.map(toProduct), total: data.total }
}

export async function getProducts({ limit = 12, skip = 0 } = {}) {
  const res = await client.get('/products', { params: { limit, skip } })
  return toList(res.data)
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