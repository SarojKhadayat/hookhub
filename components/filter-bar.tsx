'use client'

import { useState } from 'react'
import { Hook, HookCategory, ALL_CATEGORIES } from '@/lib/hooks-data'
import { HookCard } from '@/components/hook-card'

interface FilterBarProps {
  hooks: Hook[]
}

export function FilterBar({ hooks }: FilterBarProps) {
  const [active, setActive] = useState<HookCategory | 'All'>('All')

  const presentCategories = ALL_CATEGORIES.filter((cat) =>
    hooks.some((h) => h.category === cat)
  )

  const filtered = active === 'All' ? hooks : hooks.filter((h) => h.category === active)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActive('All')}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            active === 'All'
              ? 'bg-clay-600 text-white'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700'
          }`}
        >
          All
          <span className="ml-1.5 text-xs opacity-70">{hooks.length}</span>
        </button>
        {presentCategories.map((cat) => {
          const count = hooks.filter((h) => h.category === cat).length
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                active === cat
                  ? 'bg-clay-600 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-400 dark:hover:bg-stone-700'
              }`}
            >
              {cat}
              <span className="ml-1.5 text-xs opacity-70">{count}</span>
            </button>
          )
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-stone-500 dark:text-stone-400">No hooks in this category yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((hook) => (
            <HookCard key={hook.id} hook={hook} />
          ))}
        </div>
      )}
    </div>
  )
}
