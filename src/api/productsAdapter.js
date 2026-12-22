import { defaultExtras, productExtras, NEW_SINCE } from '../data/staticData'

export function toProduct(p) {
  const discount = Math.round(p.discountPercentage ?? 0)
  const salePrice = Number((p.price * (1 - discount / 100)).toFixed(2))

  const extras = { ...defaultExtras, ...productExtras[p.id] }
const isNew = p.meta?.createdAt >= NEW_SINCE

  return {
    id: p.id,
    title: p.title,
    description: p.description,
    category: p.category,
    brand: p.brand ?? '',
    sku: p.sku,
    stock: p.stock,
    rating: p.rating,
    price: salePrice,
    oldPrice: discount > 0 ? p.price : null,
    discount,
    image: p.thumbnail,
    images: p.images,
    createdAt: p.meta?.createdAt,
    weight: p.weight,
    dimensions: p.dimensions,
    warranty: p.warrantyInformation,
    shipping: p.shippingInformation,
    returns: p.returnPolicy,
    reviews: (p.reviews ?? []).map((r) => ({
      name: r.reviewerName,
      rating: r.rating,
      comment: r.comment,
      date: r.date,
    })),
    ...defaultExtras,
    ...productExtras[p.id],
    ...extras,
badge: extras.badge ?? (isNew ? 'New' : null),
  }
}

export function toCategory(c) {
  return { slug: c.slug, name: c.name }
}

// Our sort names -> the API's field names
export const apiSorts = {
  newest: { sortBy: 'meta.createdAt', order: 'desc' },
  rating: { sortBy: 'rating', order: 'desc' },
  title: { sortBy: 'title', order: 'asc' },
}

// The only API fields that getBrands needs
export const brandFields = 'brand,category'