import {baseSection} from './baseSection'
import {User} from 'lucide-react'

export default {
  name: 'aboutSection',
  title: 'About Section',
  type: 'document',
  icon: User,
  description: 'Biography section with medium and full-length bios and timeline',
  fields: [
    ...baseSection.fields,
    {
      name: 'mediumBio',
      title: 'Medium Biography',
      type: 'array',
      of: [{type: 'block'}],
      description: 'Medium-length biography (3-5 paragraphs) for the main about section',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'fullBio',
      title: 'Full Biography',
      type: 'array',
      of: [{type: 'block'}],
      description: 'Extended biography for detailed "read more" section (optional)',
    },
    {
      name: 'timeline',
      title: 'Timeline',
      type: 'reference',
      to: [{type: 'timelineSection'}],
      description: 'Career timeline with key milestones and images',
    }
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'title',
    },
    prepare({title, subtitle}: {title?: string; subtitle?: string}) {
      return {
        title: title || 'About Section',
        subtitle: subtitle || 'Biography and timeline',
      }
    },
  },
}