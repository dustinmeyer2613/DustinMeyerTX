import { useMemo, useState } from 'react'
import { CategoryFilters } from '../components/CategoryFilters'
import { Disclosure } from '../components/Disclosure'
import { Header } from '../components/Header'
import { ProductCard } from '../components/ProductCard'
import { favorites, type Category } from '../data/favorites'

export function HomePage() {
  const [selected, setSelected] = useState<Category>('All')

  const visibleItems = useMemo(() => {
    if (selected === 'All') {
      return favorites.map((item, index) => ({ item, index }))
    }

    return favorites
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.category === selected)
  }, [selected])

  const heading = selected === 'All' ? 'All favorites' : selected
  const countLabel = `${visibleItems.length} ${visibleItems.length === 1 ? 'item' : 'items'}`

  return (
    <>
      <Header />
      <Disclosure />
      <section className="favorites" aria-labelledby="favorites-heading">
        <CategoryFilters selected={selected} onSelect={setSelected} />
        <div className="favorites-heading-row">
          <h2 id="favorites-heading">{heading}</h2>
          <p className="item-count">{countLabel}</p>
        </div>
        <div className="product-list">
          {visibleItems.map(({ item, index }) => (
            <ProductCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </section>
    </>
  )
}
