'use client'

import { useState } from 'react'

const faqs = [
  {
    question: 'What are Claude Code hooks?',
    answer:
      'Claude Code hooks are shell scripts or commands that Claude Code automatically runs at specific points in its workflow — before a tool call, after a response, on session start, and more. They let you add custom behavior like logging, formatting, notifications, or guardrails without modifying Claude itself.',
  },
  {
    question: 'How do I install a hook from HookHub?',
    answer:
      'Copy the hook script from the detail page, then add it to your Claude Code settings under the matching event type (e.g. PreToolUse, PostToolUse). You can configure hooks globally in ~/.claude/settings.json or per-project in .claude/settings.json.',
  },
  {
    question: 'What event types do hooks support?',
    answer:
      'Claude Code supports four hook events: PreToolUse (runs before any tool call), PostToolUse (runs after a tool call completes), Notification (triggered when Claude sends a notification), and Stop (runs when Claude finishes a response or session ends).',
  },
  {
    question: 'Are the hooks free to use?',
    answer:
      'Yes. All hooks in HookHub are open source and free to use. Check individual hook licenses for any attribution requirements.',
  },
  {
    question: 'How do I submit my own hook?',
    answer:
      'Open an issue on the awesome-claude-code GitHub repository with your hook script, a short description, and the event type it targets. Once merged it will appear here automatically.',
  },
  {
    question: 'Can hooks break my Claude Code session?',
    answer:
      'A hook that exits with a non-zero code or produces unexpected output can interrupt Claude Code\'s flow. Always test hooks in a safe environment first and keep a backup of your settings file before adding new hooks.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-16">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Frequently asked questions
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        Everything you need to know about Claude Code hooks.
      </p>
      <div className="divide-y divide-gray-200 dark:divide-gray-800 border-t border-b border-gray-200 dark:border-gray-800">
        {faqs.map((faq, i) => (
          <div key={i}>
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between py-5 text-left gap-4 group"
            >
              <span className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {faq.question}
              </span>
              <span className="shrink-0 text-gray-400 dark:text-gray-500 text-lg leading-none select-none">
                {openIndex === i ? '−' : '+'}
              </span>
            </button>
            {openIndex === i && (
              <p className="pb-5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
