import {baseSection} from './baseSection'
import {Youtube} from 'lucide-react'

export default {
  name: 'musicVideosSection',
  title: 'Music Videos Section',
  type: 'document',
  icon: Youtube,
  description: 'Display YouTube music videos on the homepage',
  fields: [
    ...baseSection.fields,
    {
      name: 'musicVideos',
      title: 'Music Videos',
      type: 'array',
      description: 'Select music videos to display (recommended: 3 videos)',
      of: [{type: 'reference', to: [{type: 'musicVideo'}]}],
      validation: (Rule: any) => 
        Rule.min(1).error('Add at least one music video')
          .max(3).warning('Consider limiting to 3 or fewer videos for best display'),
    }
  ],
  preview: {
    select: {
      title: 'title',
      videoCount: 'musicVideos.length',
    },
    prepare({title, videoCount}: {title?: string; videoCount?: number}) {
      return {
        title: title || 'Music Videos',
        // subtitle: videoCount 
        //   ? `${videoCount} video${videoCount !== 1 ? 's' : ''} featured`
        //   : 'No videos added',
      }
    },
  },
}