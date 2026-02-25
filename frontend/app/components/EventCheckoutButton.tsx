'use client'

import { useState } from 'react'

interface EventCheckoutButtonProps {
  priceId: string
  productType: string
}

export default function EventCheckoutButton({ priceId, productType }: EventCheckoutButtonProps) {
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId, productType }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert(data.error || 'Något gick fel. Försök igen.')
      }
    } catch {
      alert('Kunde inte nå kassan. Försök igen.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="inline-flex items-center justify-center px-8 py-4 bg-brand text-white font-medium uppercase tracking-widest text-sm hover:bg-brand-dark transition-colors rounded-sm shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-wait"
    >
      {loading ? 'Laddar…' : 'Köp Biljett'}
    </button>
  )
}
