import {Link2} from 'lucide-react'

export default {
  name: 'songLinks',
  title: 'Song Links',
  type: 'object',
  icon: Link2,
  description: 'Streaming platform and purchase links for songs or albums',
  fields: [
    {
      name: 'spotify',
      title: 'Spotify',
      type: 'url',
      description: 'Spotify track or album URL',
    },
    {
      name: 'apple',
      title: 'Apple Music',
      type: 'url',
      description: 'Apple Music track or album URL',
    },
    {
      name: 'linktree',
      title: 'Linktree',
      type: 'url',
      description: 'Linktree or other link aggregator URL',
    },
    {
      name: 'youtube',
      title: 'YouTube',
      type: 'url',
      description: 'YouTube video or music URL',
    },
  ],
  preview: {
    select: {
      spotify: 'spotify',
      apple: 'apple',
      youtube: 'youtube',
    },
    prepare({spotify, apple, youtube}: {spotify?: string; apple?: string; youtube?: string}) {
      const platforms = [
        spotify && 'Spotify',
        apple && 'Apple Music',
        youtube && 'YouTube',
      ].filter(Boolean)
      
      return {
        title: 'Streaming Links',
        subtitle: platforms.length 
          ? platforms.join(', ')
          : 'No links added',
      }
    },
  },
}