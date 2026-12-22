import { useEffect, useState } from 'react'
import { categoryGroups } from '../data/staticData'
import { Button, Select } from '../ui'
import StarRating from './StarRating'
import styles from './FilterSidebar.module.css'

const TOP_PRICE = 1000 // the end of the slider means "no limit"

// "mens-watches" -> "Mens watches"
function toLabel(name) {
  return name.charAt(0).toUpperCase() + name.slice(1).replaceAll('-', ' ')
}

function PriceSlider({ maxPrice, onChange }) {
  const [draft, setDraft] = useState(null) // the value while the user is moving the slider
  const value = draft ?? (Number(maxPrice) || TOP_PRICE)

  // Wait until the slider rests for 300 ms, then change the URL once
  useEffect(() => {
    if (draft === null) return
    const timer = setTimeout(() => {
      onChange('maxPrice', draft < TOP_PRICE ? String(draft) : '')
      setDraft(null)
    }, 300)
    return () => clearTimeout(timer)
  }, [draft, onChange])

  return (
    <label className={styles.price}>
      <span className={styles.title}>Price range</span>
      <input
        type="range"
        min="10"
        max={TOP_PRICE}
        step="10"
        value={value}
        onChange={(event) => setDraft(Number(event.target.value))}
      />
      <span className={styles.priceText}>
        {value < TOP_PRICE ? `Up to $${value}` : 'Any price'}
      </span>
    </label>
  )
}

function FilterSidebar({ category, maxPrice, rating, brand, brands, onChange, onClear }) {
  const chosen = category ? category.split(',') : []

  // A tile can open a small category, such as "laptops": show it as a ticked box too
  const extra = chosen
    .filter((name) => !categoryGroups.some((group) => group.value === name))
    .map((name) => ({ value: name, label: toLabel(name) }))

  function toggleCategory(name) {
    const next = chosen.includes(name) ? chosen.filter((c) => c !== name) : [...chosen, name]
    onChange('category', next.join(','))
  }

  const brandNames = brand && !brands.includes(brand) ? [brand, ...brands] : brands

  return (
    <div className={styles.filters}>
      <fieldset>
        <legend className={styles.title}>Category</legend>
        {[...extra, ...categoryGroups].map(({ value, label }) => (
          <label key={value} className={styles.check}>
            <input
              type="checkbox"
              checked={chosen.includes(value)}
              onChange={() => toggleCategory(value)}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <PriceSlider maxPrice={maxPrice} onChange={onChange} />

      <fieldset>
        <legend className={styles.title}>Rating</legend>
        <label className={styles.check}>
          <input
            type="checkbox"
            checked={rating === '4'}
            onChange={(event) => onChange('rating', event.target.checked ? '4' : '')}
          />
          <StarRating value={4} /> &amp; Up
        </label>
      </fieldset>

      <Select
        stacked
        label="Brand"
        value={brand}
        onChange={(value) => onChange('brand', value)}
        options={[
          { value: '', label: 'All Brands' },
          ...brandNames.map((name) => ({ value: name, label: name })),
        ]}
      />

      <Button variant="soft" onClick={onClear}>
        Clear Filters
      </Button>
    </div>
  )
}

export default FilterSidebar