import {baseSection} from './baseSection'

export default {
  name: 'aboutSection',
  title: 'About Section',
  type: 'document',
  fields: [
    ...baseSection.fields,
    {
      name: 'mediumBio',
      title: 'Medium Biography',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'fullBio',
      title: 'Full Biography',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'timeline',
      title: 'Timeline',
      type: 'reference',
      to: [{ type: 'timelineSection' }]
    }
  ],
}
