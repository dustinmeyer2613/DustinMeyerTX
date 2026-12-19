import { useEffect, useRef } from 'react'
import { CATEGORIES, type Category } from '../data/favorites'

type CategoryFiltersProps = {
  selected: Category
  onSelect: (category: Category) => void
}

export function CategoryFilters({ selected, onSelect }: CategoryFiltersProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const selectedRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    selectedRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })
  }, [selected])

  return (
    <div
      className="filter-scroller"
      ref={scrollerRef}
      role="tablist"
      aria-label="Favorite categories"
    >
      {CATEGORIES.map((category) => {
        const isSelected = category === selected
        return (
          <button
            key={category}
            ref={isSelected ? selectedRef : undefined}
            type="button"
            role="tab"
            aria-selected={isSelected}
            className={isSelected ? 'filter-pill is-selected' : 'filter-pill'}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
