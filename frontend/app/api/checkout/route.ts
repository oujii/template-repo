import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2026-01-28.clover',
})

type ProductType = 'Workshop' | 'Blomsterbud' | 'Presentkort'

interface CheckoutRequest {
  priceId: string
  productType: ProductType
  successUrl?: string
  cancelUrl?: string
}

function buildSessionConfig(
  body: CheckoutRequest
): Partial<Stripe.Checkout.SessionCreateParams> {
  const { productType } = body

  switch (productType) {
    // ─── Workshop / Evenemang ───────────────────────────────────
    case 'Workshop':
      return {
        custom_fields: [
          {
            key: 'allergier',
            label: { type: 'custom', custom: 'Allergier eller specialkost?' },
            type: 'text',
            optional: true,
          },
          {
            key: 'telefon',
            label: { type: 'custom', custom: 'Telefonnummer (för sena ändringar)' },
            type: 'numeric',
            optional: false,
          },
        ],
      }

    // ─── Blomsterbud / Gåva ────────────────────────────────────
    case 'Blomsterbud':
      return {
        shipping_address_collection: {
          allowed_countries: ['SE'],
        },
        custom_fields: [
          {
            key: 'mottagare_telefon',
            label: { type: 'custom', custom: 'Mottagarens telefonnummer' },
            type: 'numeric',
            optional: false,
          },
          {
            key: 'halsning',
            label: { type: 'custom', custom: 'Hälsning på kortet' },
            type: 'text',
            optional: true,
          },
          {
            key: 'leveransdatum',
            label: { type: 'custom', custom: 'Önskat leveransdatum' },
            type: 'text',
            optional: false,
          },
          {
            key: 'bestallare_telefon',
            label: { type: 'custom', custom: 'Beställarens telefon (för fakturafrågor)' },
            type: 'numeric',
            optional: false,
          },
        ],
      }

    // ─── Presentkort ───────────────────────────────────────────
    case 'Presentkort':
      return {
        custom_fields: [
          {
            key: 'mottagare_email',
            label: { type: 'custom', custom: 'Mottagarens e-postadress' },
            type: 'text',
            optional: false,
          },
        ],
      }

    default:
      return {}
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutRequest = await request.json()

    if (!body.priceId || !body.productType) {
      return NextResponse.json(
        { error: 'priceId och productType krävs.' },
        { status: 400 }
      )
    }

    const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    const successUrl = body.successUrl || `${origin}/tack`
    const cancelUrl = body.cancelUrl || `${origin}/butik`

    const typeConfig = buildSessionConfig(body)

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      locale: 'sv',
      payment_method_types: ['card', 'swish'],
      line_items: [{ price: body.priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: cancelUrl,
      // Blomsterbud behöver billing address, andra inte
      billing_address_collection:
        body.productType === 'Blomsterbud' ? 'required' : 'auto',
      ...typeConfig,
    })

    return NextResponse.json({ url: session.url })
  } catch (err) {
    // Stripe kastar specifika fel för t.ex. utsålda produkter (inventory)
    if (err instanceof Stripe.errors.StripeError) {
      const status = err.statusCode || 500
      return NextResponse.json(
        { error: err.message },
        { status }
      )
    }

    console.error('Checkout error:', err)
    return NextResponse.json(
      { error: 'Något gick fel. Försök igen.' },
      { status: 500 }
    )
  }
}
