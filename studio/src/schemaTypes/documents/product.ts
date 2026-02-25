import { BasketIcon } from '@sanity/icons'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { defineField, defineType } from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  icon: BasketIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'product' }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'productType',
      title: 'Produkttyp',
      type: 'string',
      description: 'Styr vilka fält som visas i kassan.',
      options: {
        list: [
          { title: 'Blomsterbud', value: 'Blomsterbud' },
          { title: 'Presentkort', value: 'Presentkort' },
          { title: 'Workshop', value: 'Workshop' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (SEK)',
      type: 'number',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'image',
      title: 'Product Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'stripePriceId',
      title: 'Stripe Price ID',
      type: 'string',
      description: 'Hämta från Stripe Dashboard → Produkter → Välj produkt → Kopiera Price ID (börjar med "price_").',
      validation: (rule) => rule.regex(/^price_/, { name: 'Price ID', invert: false }),
    }),
    defineField({
      name: 'stripeUrl',
      title: 'Stripe Payment URL (gammal)',
      type: 'url',
      description: 'Äldre fält — används som fallback om stripePriceId saknas.',
      hidden: ({ document }) => !!document?.stripePriceId,
    }),
    defineField({
      name: 'isPreOrder',
      title: 'Is Pre-order?',
      type: 'boolean',
      description: 'Check this if the product is for pre-order (delivery later)',
      initialValue: false,
    }),
    defineField({
      name: 'bestBefore',
      title: 'Bäst före',
      type: 'date',
      description: 'Produkten döljs automatiskt i webbutiken efter detta datum. Lämna tomt för att alltid visa produkten.',
      options: {
        dateFormat: 'YYYY-MM-DD',
      },
    }),
    defineField({
      name: 'tags',
      title: 'Taggar / Kategorier',
      description: 'T.ex. "Blombud", "Växt", "Övrigt". Används för filtrering i butiken.',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      price: 'price',
      media: 'image',
      isPreOrder: 'isPreOrder',
    },
    prepare({ title, price, media, isPreOrder }) {
      return {
        title,
        subtitle: `${price} kr ${isPreOrder ? '(Förboka)' : ''}`,
        media,
      }
    },
  },
})
