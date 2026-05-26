export type HookCategory =
  | 'PreToolUse'
  | 'PostToolUse'
  | 'SessionStart'
  | 'SessionEnd'
  | 'Stop'
  | 'Notification'
  | 'SubagentLifecycle'
  | 'Other'

export interface Hook {
  id: string
  name: string
  category: HookCategory
  description: string
  repoUrl: string
  author?: string
}

export const hooks: Hook[] = [
  {
    id: 'prettier-auto-format',
    name: 'Prettier Auto-format',
    category: 'PostToolUse',
    description: 'Automatically runs Prettier on any file written or edited by Claude, keeping your codebase consistently formatted without manual intervention.',
    repoUrl: 'https://github.com/disler/claude-code-hooks-mastery',
    author: 'disler',
  },
  {
    id: 'desktop-notification',
    name: 'Desktop Notification',
    category: 'Stop',
    description: 'Sends a native desktop notification (macOS/Linux) when Claude finishes a task, so you can context-switch away and get called back when work is done.',
    repoUrl: 'https://github.com/hesreallyhim/awesome-claude-code',
    author: 'hesreallyhim',
  },
  {
    id: 'git-auto-commit',
    name: 'Git Auto-commit',
    category: 'PostToolUse',
    description: 'Automatically stages and commits file changes made by Claude with a descriptive commit message, giving you a clean per-step git history.',
    repoUrl: 'https://github.com/disler/claude-code-hooks-mastery',
    author: 'disler',
  },
  {
    id: 'dangerous-command-blocker',
    name: 'Dangerous Command Blocker',
    category: 'PreToolUse',
    description: 'Intercepts Bash tool calls and blocks destructive commands like rm -rf, git reset --hard, and DROP TABLE before they execute.',
    repoUrl: 'https://github.com/disler/claude-code-hooks-mastery',
    author: 'disler',
  },
  {
    id: 'test-runner',
    name: 'Test Runner on Save',
    category: 'PostToolUse',
    description: 'Triggers your test suite automatically after Claude writes to source files, surfacing regressions immediately without leaving the session.',
    repoUrl: 'https://github.com/ChrisWiles/claude-code-showcase',
    author: 'ChrisWiles',
  },
  {
    id: 'slack-notifier',
    name: 'Slack Notifier',
    category: 'Notification',
    description: 'Posts a Slack message to a configured channel when Claude completes a task or hits an error, keeping distributed teams in the loop.',
    repoUrl: 'https://github.com/hesreallyhim/awesome-claude-code',
    author: 'hesreallyhim',
  },
  {
    id: 'session-logger',
    name: 'Session Activity Logger',
    category: 'SessionStart',
    description: 'Records session start time, working directory, and environment metadata to a log file for auditing and usage analytics.',
    repoUrl: 'https://github.com/luongnv89/claude-howto',
    author: 'luongnv89',
  },
  {
    id: 'eslint-auto-fix',
    name: 'ESLint Auto-fix',
    category: 'PostToolUse',
    description: 'Runs eslint --fix on JavaScript and TypeScript files immediately after Claude writes them, eliminating lint errors before they accumulate.',
    repoUrl: 'https://github.com/disler/claude-code-hooks-mastery',
    author: 'disler',
  },
  {
    id: 'token-usage-tracker',
    name: 'Token Usage Tracker',
    category: 'SessionEnd',
    description: 'Captures token consumption at session end and appends it to a local CSV, helping you monitor costs and optimize prompt efficiency over time.',
    repoUrl: 'https://github.com/luongnv89/claude-howto',
    author: 'luongnv89',
  },
  {
    id: 'secret-scanner',
    name: 'Secret Scanner',
    category: 'PreToolUse',
    description: 'Scans files before Claude writes them for hardcoded API keys, passwords, and tokens, blocking the write if secrets are detected.',
    repoUrl: 'https://github.com/disler/claude-code-hooks-mastery',
    author: 'disler',
  },
  {
    id: 'sound-alert',
    name: 'Sound Alert',
    category: 'Stop',
    description: 'Plays a short audio chime when Claude finishes responding, giving you an ambient signal to return to your terminal without polling.',
    repoUrl: 'https://github.com/hesreallyhim/awesome-claude-code',
    author: 'hesreallyhim',
  },
  {
    id: 'subagent-monitor',
    name: 'Subagent Activity Monitor',
    category: 'SubagentLifecycle',
    description: 'Logs each subagent start and stop event with timestamps and task descriptions, giving you full visibility into parallel agent execution.',
    repoUrl: 'https://github.com/ChrisWiles/claude-code-showcase',
    author: 'ChrisWiles',
  },
]

export const ALL_CATEGORIES: HookCategory[] = [
  'PreToolUse',
  'PostToolUse',
  'SessionStart',
  'SessionEnd',
  'Stop',
  'Notification',
  'SubagentLifecycle',
  'Other',
]

export const CATEGORY_COLORS: Record<HookCategory, string> = {
  PreToolUse: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  PostToolUse: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  SessionStart: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  SessionEnd: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  Stop: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  Notification: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  SubagentLifecycle: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
  Other: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
}
