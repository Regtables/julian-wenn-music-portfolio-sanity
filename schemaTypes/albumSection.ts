import {baseSection} from './baseSection'

export default {
  name: 'albumSection',
  title: 'Album Section',
  type: 'document',
  fields: [
    ...baseSection.fields,
    {
      name: 'album',
      title: 'Album',
      type: 'reference',
      to: [{ type: 'album' }]
    }
  ],
}
