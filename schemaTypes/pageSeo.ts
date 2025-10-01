export default {
  name: 'pageSeo',
  title: 'Page SEO',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Page Title',
      type: 'string',
      description: 'Override the default title',
    },
    {
      name: 'description',
      title: 'Page Description',
      type: 'text',
      rows: 3,
      description: 'Override the default description',
    },
    {
      name: 'ogImage',
      title: 'Social Share Image',
      type: 'image',
      description: 'Override the default social share image',
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
        },
      ],
    },
    {
      name: 'noIndex',
      title: 'No Index',
      type: 'boolean',
      description: 'Hide this page from search engines',
      initialValue: false,
    },
    {
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      description: 'Override the default canonical URL',
    },
  ],
}