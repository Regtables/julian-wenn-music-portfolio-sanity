import {baseSection} from './baseSection'
import {Album} from 'lucide-react'

export default {
  name: 'albumSection',
  title: 'Album Section',
  type: 'document',
  icon: Album,
  description: 'Feature a specific album or EP on the homepage',
  fields: [
    ...baseSection.fields,
    {
      name: 'album',
      title: 'Album',
      type: 'reference',
      to: [{type: 'album'}],
      description: 'Select an album to feature in this section',
      validation: (Rule: any) => Rule.required(),
    }
  ],
  preview: {
    select: {
      title: 'title',
      albumTitle: 'album.albumTitle',
      media: 'album.artwork.image',
    },
    prepare({title, albumTitle, media}: {title?: string; albumTitle?: string; media?: any}) {
      return {
        title: title || 'Album Section',
        subtitle: albumTitle || 'No album selected',
        media,
      }
    },
  },
}