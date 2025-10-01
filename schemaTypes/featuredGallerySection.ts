import { baseSection } from "./baseSection";

export default {
  name: 'featuredGallerySection',
  title: 'Featured Gallery Section',
  type: 'document',
  fields: [
    ...baseSection.fields,
    {
      name: 'featuredMedia',
      title: 'Featured Media',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'media' }] }]
    }
  ]
}