import {baseSection} from './baseSection'
import {ListMusic} from 'lucide-react'

export default {
  name: 'featuredMusicSection',
  title: 'Featured Music Section',
  type: 'document',
  icon: ListMusic,
  description: 'Showcase selected songs and tracks on the homepage',
  fields: [
    ...baseSection.fields,
    {
      name: 'featuredMusic',
      title: 'Featured Music',
      type: 'array',
      description: 'Select songs to feature (recommended: 3 tracks)',
      of: [{type: 'reference', to: [{type: 'song'}]}],
      validation: (Rule: any) => 
        Rule.min(1).error('Add at least one song')
          .max(3).warning('Consider limiting to 3 or fewer songs for best display'),
    }
  ],
  preview: {
    select: {
      title: 'title',
      songCount: 'featuredMusic.length',
    },
    prepare({title, songCount}: {title?: string; songCount?: number}) {
      return {
        title: title || 'Featured Music',
        // subtitle: songCount 
        //   ? `${songCount} song${songCount !== 1 ? 's' : ''} featured`
        //   : 'No songs added',
      }
    },
  },
}