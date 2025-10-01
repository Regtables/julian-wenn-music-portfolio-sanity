import { baseSection } from "./baseSection";

export default {
  name: 'featuredMusicSection',
  title: 'Featured Music Section',
  type: 'document',
  fields: [
    ...baseSection.fields,
    {
      name: 'featuredMusic',
      title: 'Featured Music',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'song' }] }]
    }
  ]
}