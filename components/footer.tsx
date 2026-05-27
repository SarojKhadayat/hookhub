export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">HookHub</span>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Community-curated directory of open source Claude Code hooks. Find, share, and install
              hooks to extend your AI coding workflow.
            </p>
          </div>
          <div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">Resources</span>
            <ul className="mt-2 space-y-2">
              <li>
                <a
                  href="https://docs.anthropic.com/en/docs/claude-code/hooks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Hooks documentation
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/hesreallyhim/awesome-claude-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  awesome-claude-code
                </a>
              </li>
              <li>
                <a
                  href="https://claude.ai/code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Claude Code
                </a>
              </li>
            </ul>
          </div>
          <div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">Contribute</span>
            <ul className="mt-2 space-y-2">
              <li>
                <a
                  href="https://github.com/hesreallyhim/awesome-claude-code/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Submit a hook
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/hesreallyhim/awesome-claude-code/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Report an issue
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400 dark:text-gray-500">
          <span>© {new Date().getFullYear()} HookHub — community Claude Code hooks directory</span>
          <span>Built with Next.js &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  )
}
