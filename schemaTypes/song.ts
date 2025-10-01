import {Music} from 'lucide-react'

export default {
  name: 'song',
  title: 'Song',
  type: 'document',
  icon: Music,
  description: 'Individual song or track with artwork and streaming links',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Song or track title',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'artwork',
      title: 'Artwork',
      type: 'imageWithAlt',
      description: 'Cover art or album artwork for this song',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'Brief description or notes about the song',
      rows: 4,
    },
    {
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'Song length in format mm:ss (e.g., "3:45")',
      validation: (Rule: any) => 
        Rule.regex(/^\d{1,2}:\d{2}$/, {
          name: 'duration format',
          invert: false
        }).error('Duration must be in format mm:ss (e.g., "3:45")'),
    },
    {
      name: 'links',
      title: 'Links',
      type: 'songLinks',
      description: 'Streaming and listening platform links',
    }
  ],
  preview: {
    select: {
      title: 'name',
      duration: 'duration',
      media: 'artwork.image',
    },
    prepare({title, duration, media}: {title?: string; duration?: string; media?: any}) {
      return {
        title: title || 'Untitled Song',
        subtitle: duration ? `Duration: ${duration}` : 'No duration set',
        media,
      }
    },
  },
}