import { Hook, CATEGORY_COLORS } from '@/lib/hooks-data'

interface HookCardProps {
  hook: Hook
}

export function HookCard({ hook }: HookCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 shadow-sm hover:shadow-md hover:border-clay-300 dark:hover:border-clay-800 transition-all">
      <span
        className={`self-start rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[hook.category]}`}
      >
        {hook.category}
      </span>
      <div className="flex flex-col gap-1.5 flex-1">
        <h2 className="text-base font-semibold text-stone-900 dark:text-stone-50 leading-snug">
          {hook.name}
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-3">
          {hook.description}
        </p>
      </div>
      <div className="flex items-center justify-between pt-1">
        {hook.author && (
          <span className="text-xs text-stone-400 dark:text-stone-500">
            by {hook.author}
          </span>
        )}
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-sm font-medium text-clay-600 dark:text-clay-400 hover:text-clay-800 dark:hover:text-clay-300 flex items-center gap-1 transition-colors"
        >
          View on GitHub
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>
    </div>
  )
}
