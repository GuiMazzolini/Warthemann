import { defineField, defineType } from 'sanity';

function isBook(document: { kind?: unknown } | undefined) {
  return document?.kind === 'buch';
}

export const beitrag = defineType({
  name: 'beitrag',
  title: 'Beitrag',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Titel',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Adresse',
      type: 'slug',
      options: { source: 'title' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Datum',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'kind',
      title: 'Art',
      type: 'string',
      initialValue: 'beitrag',
      options: {
        list: [
          { title: 'Buchempfehlung', value: 'buch' },
          { title: 'Beitrag', value: 'beitrag' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cover',
      title: 'Titelbild',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Beschreibung', type: 'string' }],
    }),
    defineField({
      name: 'age',
      title: 'Alter',
      type: 'string',
      hidden: ({ document }) => !isBook(document as { kind?: unknown } | undefined),
    }),
    defineField({
      name: 'group',
      title: 'Gruppe',
      type: 'string',
      hidden: ({ document }) => !isBook(document as { kind?: unknown } | undefined),
      options: {
        list: [
          { title: 'Kinder', value: 'kinder' },
          { title: 'Jugend', value: 'jugend' },
          { title: 'Erwachsene', value: 'erwachsene' },
        ],
        layout: 'radio',
      },
    }),
    defineField({ name: 'author', title: 'Autor', type: 'string', hidden: ({ document }) => !isBook(document as { kind?: unknown } | undefined) }),
    defineField({ name: 'publisher', title: 'Verlag', type: 'string', hidden: ({ document }) => !isBook(document as { kind?: unknown } | undefined) }),
    defineField({ name: 'price', title: 'Preis', type: 'string', hidden: ({ document }) => !isBook(document as { kind?: unknown } | undefined) }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          fields: [{ name: 'alt', title: 'Beschreibung', type: 'string' }],
        },
      ],
    }),
  ],
});
