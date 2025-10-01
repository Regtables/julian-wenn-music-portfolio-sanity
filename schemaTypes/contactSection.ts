import {baseSection} from './baseSection'
import {Mail} from 'lucide-react'

export default {
  name: 'contactSection',
  title: 'Contact Section',
  type: 'document',
  icon: Mail,
  description: 'Contact form section with image and text',
  fields: [
    ...baseSection.fields,
    {
      name: 'image',
      title: 'Image',
      type: 'imageWithAlt',
      description: 'Background or featured image for the contact section',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'text',
      title: 'Text',
      type: 'text',
      description: 'Introductory text or call-to-action above the contact form',
      rows: 3,
      validation: (Rule: any) => Rule.required(),
    }
  ],
  preview: {
    select: {
      title: 'title',
      text: 'text',
      media: 'image.image',
    },
    prepare({title, text, media}: {title?: string; text?: string; media?: any}) {
      return {
        title: title || 'Contact Section',
        subtitle: text ? text.substring(0, 60) + '...' : 'No text added',
        media,
      }
    },
  },
}