import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tack för din beställning',
}

export default function TackPage() {
  return (
    <div className="pt-24 min-h-screen bg-stone-50 pb-20">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <div className="bg-white shadow-sm rounded-sm p-12 md:p-16 mt-12">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6">
            Tack för din beställning!
          </h1>
          <p className="text-lg text-stone-600 mb-8">
            Du kommer att få en bekräftelse via e-post från Stripe. Vid frågor, kontakta oss gärna.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/butik"
              className="inline-flex items-center justify-center px-8 py-4 bg-brand text-white font-medium uppercase tracking-widest text-sm hover:bg-brand-dark transition-colors rounded-sm"
            >
              Tillbaka till butiken
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 border border-brand text-brand font-medium uppercase tracking-widest text-sm hover:bg-brand hover:text-white transition-colors rounded-sm"
            >
              Till startsidan
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
