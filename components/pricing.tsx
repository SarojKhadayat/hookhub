'use client'

import { useState } from 'react'

const tiers = [
  {
    name: 'Free',
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'Everything you need to share hooks with the community.',
    cta: 'Get started',
    highlighted: false,
    features: [
      'Submit unlimited hooks',
      'Basic listing in directory',
      'Community access',
      'Open source license',
    ],
  },
  {
    name: 'Pro',
    monthlyPrice: 9,
    annualPrice: 7,
    description: 'For contributors who want maximum visibility and insights.',
    cta: 'Upgrade to Pro',
    highlighted: true,
    features: [
      'Everything in Free',
      'Featured placement in directory',
      'Priority hook review',
      'Analytics & view counts',
      'Custom hook branding',
    ],
  },
]

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-16 border-t border-stone-200 dark:border-stone-800">
      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 dark:text-stone-50 mb-2">
        Simple, transparent pricing
      </h2>
      <p className="text-stone-500 dark:text-stone-400 mb-8">
        Start for free. Upgrade when you need more reach.
      </p>

      <div className="flex items-center gap-3 mb-10">
        <span className={`text-sm font-medium ${!annual ? 'text-stone-900 dark:text-stone-50' : 'text-stone-500 dark:text-stone-400'}`}>
          Monthly
        </span>
        <button
          onClick={() => setAnnual(!annual)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-clay-500 focus:ring-offset-2 ${
            annual ? 'bg-clay-600' : 'bg-stone-200 dark:bg-stone-700'
          }`}
          role="switch"
          aria-checked={annual}
          aria-label="Toggle between monthly and annual pricing"
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
              annual ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
        <span className={`text-sm font-medium ${annual ? 'text-stone-900 dark:text-stone-50' : 'text-stone-500 dark:text-stone-400'}`}>
          Annual
        </span>
        {annual && (
          <span className="rounded-full bg-green-100 dark:bg-green-900 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:text-green-300">
            Save 22%
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
        {tiers.map((tier) => {
          const price = annual ? tier.annualPrice : tier.monthlyPrice

          return (
            <div
              key={tier.name}
              className={`flex flex-col rounded-xl border p-6 shadow-sm ${
                tier.highlighted
                  ? 'border-clay-600 dark:border-clay-500 bg-clay-50 dark:bg-clay-900/30'
                  : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900'
              }`}
            >
              <div className="mb-4">
                <h3 className="text-base font-semibold text-stone-900 dark:text-stone-50 mb-1">
                  {tier.name}
                </h3>
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  {tier.description}
                </p>
              </div>

              <div className="mb-6">
                <span className="text-3xl font-bold text-stone-900 dark:text-stone-50">
                  ${price}
                </span>
                <span className="text-sm text-stone-500 dark:text-stone-400 ml-1">
                  {price === 0 ? 'forever' : annual ? '/mo, billed annually' : '/mo'}
                </span>
              </div>

              <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-stone-700 dark:text-stone-300">
                    <svg className="mt-0.5 shrink-0 text-clay-600 dark:text-clay-400" width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  tier.highlighted
                    ? 'bg-clay-600 hover:bg-clay-700 text-white'
                    : 'bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-50'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
