export function Footer() {
  return (
    <footer className="border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <span className="text-sm font-semibold text-stone-900 dark:text-stone-50">HookHub</span>
            <p className="mt-2 text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
              Community-curated directory of open source Claude Code hooks. Find, share, and install
              hooks to extend your AI coding workflow.
            </p>
          </div>
          <div>
            <span className="text-sm font-semibold text-stone-900 dark:text-stone-50">Resources</span>
            <ul className="mt-2 space-y-2">
              <li>
                <a
                  href="https://docs.anthropic.com/en/docs/claude-code/hooks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-500 dark:text-stone-400 hover:text-clay-600 dark:hover:text-clay-400 transition-colors"
                >
                  Hooks documentation
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/hesreallyhim/awesome-claude-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-500 dark:text-stone-400 hover:text-clay-600 dark:hover:text-clay-400 transition-colors"
                >
                  awesome-claude-code
                </a>
              </li>
              <li>
                <a
                  href="https://claude.ai/code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-500 dark:text-stone-400 hover:text-clay-600 dark:hover:text-clay-400 transition-colors"
                >
                  Claude Code
                </a>
              </li>
            </ul>
          </div>
          <div>
            <span className="text-sm font-semibold text-stone-900 dark:text-stone-50">Contribute</span>
            <ul className="mt-2 space-y-2">
              <li>
                <a
                  href="https://github.com/hesreallyhim/awesome-claude-code/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-500 dark:text-stone-400 hover:text-clay-600 dark:hover:text-clay-400 transition-colors"
                >
                  Submit a hook
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/hesreallyhim/awesome-claude-code/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-stone-500 dark:text-stone-400 hover:text-clay-600 dark:hover:text-clay-400 transition-colors"
                >
                  Report an issue
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-200 dark:border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-400 dark:text-stone-500">
          <span>© {new Date().getFullYear()} HookHub — community Claude Code hooks directory</span>
          <span>Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  )
}
