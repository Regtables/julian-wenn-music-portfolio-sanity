import {baseSection} from './baseSection'
import {Images} from 'lucide-react'

export default {
  name: 'featuredGallerySection',
  title: 'Featured Gallery Section',
  type: 'document',
  icon: Images,
  description: 'Photo and video gallery showcase',
  fields: [
    ...baseSection.fields,
    {
      name: 'featuredMedia',
      title: 'Featured Media',
      type: 'array',
      description: 'Select images and videos for the gallery (recommended: 8-12 items)',
      of: [{type: 'reference', to: [{type: 'media'}]}],
      validation: (Rule: any) => 
        Rule.min(1).error('Add at least one media item')
          .max(12).warning('Consider limiting to 12 or fewer items for optimal loading'),
    }
  ],
  preview: {
    select: {
      title: 'title',
      mediaCount: 'featuredMedia.length',
      firstMedia: 'featuredMedia.0.image.image',
    },
    prepare({title, mediaCount, firstMedia}: {title?: string; mediaCount?: number; firstMedia?: any}) {
      return {
        title: title || 'Featured Gallery',
        // subtitle: mediaCount 
        //   ? `${mediaCount} item${mediaCount !== 1 ? 's' : ''} in gallery`
        //   : 'No media added',
        // media: firstMedia,
      }
    },
  },
}