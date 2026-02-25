import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { sanityFetch } from '@/sanity/lib/live'
import { settingsQuery } from '@/sanity/lib/queries'

export const metadata: Metadata = {
  title: 'Om oss',
  description:
    'TODO: About page meta description.',
}

export default async function OmOssPage() {
  const { data: settings } = await sanityFetch({ query: settingsQuery })

  const openingHours = settings?.openingHours || {
    weekdays: '10 - 18',
    saturday: '10 - 15',
    sunday: 'Stängt'
  }
  const customOpeningHoursLines =
    settings?.openingHours?.customText
      ?.split('\n')
      .map((line: string) => line.trim())
      .filter(Boolean) || []
  const parsedCustomOpeningHours = customOpeningHoursLines.map((line: string) => {
    const separatorIndex = line.indexOf(':')
    if (separatorIndex === -1) {
      return { label: line, value: null }
    }

    const label = line.slice(0, separatorIndex).trim()
    const value = line.slice(separatorIndex + 1).trim()
    if (!label || !value) {
      return { label: line, value: null }
    }

    return { label, value }
  })
  const contactInfo = settings?.contactInfo || {
    address: 'TODO: Address',
    phone: 'TODO: Phone',
    email: 'TODO: email@example.com'
  }

  return (
    <div className="pt-24 min-h-screen bg-stone-50 pb-20">

      {/* HERO SECTION */}
      <section className="relative h-[50vh] flex items-center justify-center bg-brand-dark overflow-hidden">
        <div className="absolute inset-0 bg-brand-dark opacity-50 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-4 drop-shadow-md">
            Välkommen till oss
          </h1>
          <p className="text-xl text-white/90 font-light max-w-2xl mx-auto drop-shadow-sm font-serif">
            TODO: Tagline.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 max-w-5xl -mt-16 relative z-20">

        {/* INFO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {/* Opening Hours */}
          <div className="bg-white p-8 shadow-sm rounded-sm border-t-4 border-brand">
            <h3 className="text-xl font-serif text-brand-dark mb-4 tracking-wider text-sm font-bold">Öppettider</h3>
            {parsedCustomOpeningHours.length > 0 ? (
              <ul className="space-y-2 text-stone-600">
                {parsedCustomOpeningHours.map((entry: any, index: number) =>
                  entry.value ? (
                    <li key={`${entry.label}-${index}`} className="flex justify-between">
                      <span>{entry.label}</span>
                      <span className="font-bold text-brand-dark">{entry.value}</span>
                    </li>
                  ) : (
                    <li key={`${entry.label}-${index}`} className="font-bold text-brand-dark">
                      {entry.label}
                    </li>
                  ),
                )}
              </ul>
            ) : (
              <ul className="space-y-2 text-stone-600">
                <li className="flex justify-between"><span>Vardagar</span> <span className="font-bold text-brand-dark">{openingHours.weekdays}</span></li>
                <li className="flex justify-between"><span>Lördag</span> <span className="font-bold text-brand-dark">{openingHours.saturday}</span></li>
                <li className="flex justify-between"><span>Söndag</span> <span className="font-bold text-brand-dark">{openingHours.sunday}</span></li>
              </ul>
            )}
          </div>

          {/* Contact */}
          <div className="bg-white p-8 shadow-sm rounded-sm border-t-4 border-brand-light">
            <h3 className="text-xl font-serif text-brand-dark mb-4 tracking-wider text-sm font-bold">Kontakt</h3>
            <div className="space-y-2 text-stone-600">
              <p className="font-bold text-brand-dark">{contactInfo.phone}</p>
              <p>{contactInfo.email}</p>
            </div>
          </div>

          {/* Address */}
          <div className="bg-white p-8 shadow-sm rounded-sm border-t-4 border-accent">
            <h3 className="text-xl font-serif text-brand-dark mb-4 tracking-wider text-sm font-bold">Adress</h3>
            <div className="space-y-2 text-stone-600">
              <p className="font-bold text-brand-dark">{contactInfo.address}</p>
            </div>
          </div>
        </div>

        {/* OM OSS TEXTBLOCK */}
        <div className="py-20 border-t border-stone-200">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-brand-dark mb-4">Om oss</h2>
            <div className="w-24 h-1 bg-brand mx-auto"></div>
          </div>

          <div className="prose prose-stone prose-lg max-w-3xl mx-auto text-stone-700 mb-20 space-y-14">
            {/* TODO: Replace with your business story */}
            <section>
              <h3 className="font-serif text-brand-dark">Vår historia</h3>
              <p>TODO: Write your business history here.</p>
            </section>

            <section>
              <h3 className="font-serif text-brand-dark">Vår vision</h3>
              <p>TODO: Write your vision here.</p>
            </section>
          </div>

          {/* TODO: Add team/owner photo and info */}
          <div className="bg-brand-light/10 p-8 md:p-16 text-center rounded-sm">
            <h3 className="text-3xl font-serif text-brand-dark mb-2">TODO: Names</h3>
            <p className="text-brand font-medium uppercase tracking-wider text-sm mb-6">TODO: Role</p>
            <p className="text-lg text-stone-700 italic max-w-2xl mx-auto leading-relaxed">
              "TODO: Quote"
            </p>
          </div>
        </div>

        {/* TODO: Add Google Maps embed for your location */}
        <div className="mt-20 h-96 w-full rounded-sm overflow-hidden shadow-sm">
          <div className="w-full h-full bg-stone-200 flex items-center justify-center text-stone-400">
            TODO: Embed Google Maps iframe here
          </div>
        </div>

      </div>
    </div>
  )
}
