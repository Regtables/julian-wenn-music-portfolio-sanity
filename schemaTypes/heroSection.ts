import {baseSection} from './baseSection'
import {Sparkles} from 'lucide-react'

export default {
  name: 'heroSection',
  title: 'Hero Section',
  type: 'document',
  icon: Sparkles,
  description: 'Main banner section with background images and bio',
  fields: [
    ...baseSection.fields,
    {
      name: 'backgroundImageDesktop',
      title: 'Background Image Desktop',
      type: 'reference',
      to: [{type: 'media'}],
      description: 'Background image for desktop/large screens (recommended: 1920x1080px or larger)',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'backgroundImageMobile',
      title: 'Background Image Mobile',
      type: 'reference',
      to: [{type: 'media'}],
      description: 'Background image for mobile/small screens (recommended: 750x1334px portrait)',
    },
    {
      name: 'shortBio',
      title: 'Short Biography',
      type: 'text',
      description: 'Brief introduction or tagline displayed on the hero section (2-3 sentences recommended)',
      rows: 5,
      validation: (Rule: any) => 
        Rule.max(500).warning('Keep the bio concise for better readability'),
    },
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'title',
      media: 'backgroundImageDesktop.image.image',
    },
    prepare({title, subtitle, media}: {title?: string; subtitle?: string; media?: any}) {
      return {
        title: title || 'Hero Section',
        subtitle: subtitle || 'Main banner section',
        media,
      }
    },
  },
}