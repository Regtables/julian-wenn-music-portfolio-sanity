import {Disc3} from 'lucide-react'

export default {
  name: 'album',
  title: 'Album',
  type: 'document',
  icon: Disc3,
  description: 'Full album or EP with artwork, tracks, and streaming links',
  fields: [
    {
      name: 'albumTitle',
      title: 'Album Title',
      type: 'string',
      description: 'Name of the album or EP',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Album Description',
      type: 'text',
      description: 'Brief description or story behind the album',
      rows: 4,
    },
    {
      name: 'artwork',
      title: 'Album Artwork',
      type: 'imageWithAlt',
      description: 'Album cover art (recommended: square format, min 1500x1500px)',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'listenLinks',
      title: 'Listen Links',
      type: 'songLinks',
      description: 'Links to stream or purchase the full album',
    },
    {
      name: 'trackList',
      title: 'Track List',
      type: 'array',
      description: 'Songs included in this album (in order)',
      of: [{type: 'reference', to: [{ type: 'song' }]}],
      validation: (Rule: any) => Rule.min(1).error('Add at least one track'),
    },
  ],
  preview: {
    select: {
      title: 'albumTitle',
      trackCount: 'trackList.length',
      media: 'artwork.image',
    },
    prepare({title, trackCount, media}: {title?: string; trackCount?: number; media?: any}) {
      return {
        title: title || 'Untitled Album',
        // subtitle: trackCount ? `${trackCount} track${trackCount !== 1 ? 's' : ''}` : 'No tracks added',
        media,
      }
    },
  },
}