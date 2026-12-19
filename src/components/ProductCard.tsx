import type { Favorite } from '../data/favorites'

type ProductCardProps = {
  item: Favorite
  index: number
}

export function ProductCard({ item, index }: ProductCardProps) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <article className="product-card">
      <div className="product-meta">
        <p className="product-category">{item.category}</p>
        <span className="product-rule" aria-hidden="true" />
        <p className="product-number">{number}</p>
      </div>
      <h3>{item.name}</h3>
      <p className="product-note">{item.note}</p>
      <a
        className="amazon-button"
        href={item.url}
        target="_blank"
        rel="noopener noreferrer sponsored"
      >
        View on Amazon (paid link)
        <span aria-hidden="true">↗</span>
      </a>
    </article>
  )
}
