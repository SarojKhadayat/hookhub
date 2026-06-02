import { Header } from '@/components/header'
import { FilterBar } from '@/components/filter-bar'
import { FAQ } from '@/components/faq'
import { ContactForm } from '@/components/contact-form'
import { Pricing } from '@/components/pricing'
import { Footer } from '@/components/footer'
import { hooks } from '@/lib/hooks-data'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <Header />
      <main className="flex-1 w-full">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-12">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Browse Claude Code Hooks
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-base">
              {hooks.length} open source hooks — filter by event type to find what you need.
            </p>
          </div>
          <FilterBar hooks={hooks} />
        </div>
        <FAQ />
        <ContactForm />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
