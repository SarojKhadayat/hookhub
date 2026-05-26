export function Header() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            Hook<span className="text-indigo-600 dark:text-indigo-400">Hub</span>
          </span>
        </div>
        <span className="hidden sm:inline text-sm text-gray-500 dark:text-gray-400 border-l border-gray-200 dark:border-gray-700 pl-3">
          Discover open source Claude Code hooks
        </span>
      </div>
    </header>
  )
}
