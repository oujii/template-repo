import {CalendarIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Rubrik',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL-namn)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Datum och Tid',
      type: 'datetime',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Pris-text',
      description: 'T.ex. "295 kr", "Gratis" eller "Ingår i entrén"',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Omslagsbild',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'description',
      title: 'Beskrivning',
      description: 'Lång beskrivning om eventet, klädsel, vad som ingår etc.',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'stripePriceId',
      title: 'Stripe Price ID',
      type: 'string',
      description: 'Hämta från Stripe Dashboard → Produkter → Kopiera Price ID (börjar med "price_"). Lämna tomt för gratis event.',
      validation: (rule) => rule.regex(/^price_/, { name: 'Price ID', invert: false }),
    }),
    defineField({
      name: 'bookingUrl',
      title: 'Bokningslänk (Valfritt)',
      description: 'Extern bokningslänk (Cal.com, Google Forms). Ignoreras om Stripe Price ID är ifyllt.',
      type: 'url',
      hidden: ({ document }) => !!document?.stripePriceId,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
      media: 'image',
    },
    prepare({title, date, media}) {
      return {
        title,
        subtitle: date ? new Date(date).toLocaleDateString() : 'Inget datum satt',
        media,
      }
    },
  },
})