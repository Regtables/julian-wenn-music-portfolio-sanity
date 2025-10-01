import {Calendar} from 'lucide-react'

export default {
  name: 'timelineSection',
  title: 'Timeline Section',
  type: 'document',
  icon: Calendar,
  description: 'Career timeline with milestones, years, and photos',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Section title (e.g., "My Journey")',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'timeline',
      title: 'Timeline',
      type: 'array',
      description: 'Chronological list of career milestones (max 5 milestones)',
      validation: (Rule: any) => Rule.required().max(5),
      of: [
        {
          name: 'milestone',
          title: 'Timeline Milestone',
          type: 'object',
          fields: [
            {
              name: 'year',
              title: 'Year',
              type: 'string',
              description: 'Year or date of this milestone (e.g., "2020")',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
              description: 'What happened during this time period',
              rows: 3,
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'images',
              title: 'Images',
              type: 'array',
              description: 'Photos from this time period. First image is the main one (the big image), second image is the smaller one.',
              of: [{type: 'reference', to: [{type: 'media'}]}],
              validation: (Rule: any) => 
                Rule.max(2)
            },
          ],
          preview: {
            select: {
              year: 'year',
              description: 'description',
              image: 'images.0.image.image',
            },
            prepare({year, description, image}: {year?: string; description?: string; image?: any}) {
              return {
                title: year || 'Year not set',
                subtitle: description ? description.substring(0, 60) + '...' : 'No description',
                media: image,
              }
            },
          },
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      milestoneCount: 'timeline.length',
    },
    prepare({title, milestoneCount}: {title?: string; milestoneCount?: number}) {
      return {
        title: title || 'Timeline',
        // subtitle: milestoneCount 
        //   ? `${milestoneCount} milestone${milestoneCount !== 1 ? 's' : ''}`
        //   : 'No milestones added',
      }
    },
  },
}