export function Header() {
  return (
    <header className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="font-serif text-2xl font-medium tracking-tight text-stone-900 dark:text-stone-50">
            Hook<span className="text-clay-600 dark:text-clay-400">Hub</span>
          </span>
        </div>
        <span className="hidden sm:inline text-sm text-stone-500 dark:text-stone-400 border-l border-stone-200 dark:border-stone-700 pl-3">
          Discover open source Claude Code hooks
        </span>
      </div>
    </header>
  )
}
