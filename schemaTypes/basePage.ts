export const basePage = {
  name: 'basePage',
  title: 'Base Page',
  type: 'object',
  fields: [
    {
      name: 'heading',
      title: 'Page Heading',
      type: 'string'
    },
    {
      name: 'pageSeo',
      title: 'Page SEO',
      type: 'pageSeo',
      description: 'SEO metadata for the page'
    },
  ]
}