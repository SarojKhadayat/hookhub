import { Header } from '@/components/header'
import { FilterBar } from '@/components/filter-bar'
import { hooks } from '@/lib/hooks-data'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <Header />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Browse Claude Code Hooks
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-base">
            {hooks.length} open source hooks — filter by event type to find what you need.
          </p>
        </div>
        <FilterBar hooks={hooks} />
      </main>
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between text-sm text-gray-400 dark:text-gray-500">
          <span>HookHub — community Claude Code hooks directory</span>
          <a
            href="https://github.com/hesreallyhim/awesome-claude-code/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            Submit a hook →
          </a>
        </div>
      </footer>
    </div>
  )
}
