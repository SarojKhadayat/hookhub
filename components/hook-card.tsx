import { Hook, CATEGORY_COLORS } from '@/lib/hooks-data'

interface HookCardProps {
  hook: Hook
}

export function HookCard({ hook }: HookCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm hover:shadow-md transition-shadow">
      <span
        className={`self-start rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[hook.category]}`}
      >
        {hook.category}
      </span>
      <div className="flex flex-col gap-1.5 flex-1">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white leading-snug">
          {hook.name}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
          {hook.description}
        </p>
      </div>
      <div className="flex items-center justify-between pt-1">
        {hook.author && (
          <span className="text-xs text-gray-400 dark:text-gray-500">
            by {hook.author}
          </span>
        )}
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 flex items-center gap-1 transition-colors"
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
