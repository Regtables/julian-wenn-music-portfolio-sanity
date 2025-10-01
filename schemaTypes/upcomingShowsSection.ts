import {baseSection} from './baseSection'
import {CalendarDays} from 'lucide-react'

export default {
  name: 'upcomingShowsSection',
  title: 'Upcoming Shows Section',
  type: 'document',
  icon: CalendarDays,
  description: 'Display upcoming concerts, gigs, and live events',
  fields: [
    ...baseSection.fields,
    {
      name: 'upcomingShows',
      title: 'Upcoming Shows',
      type: 'array',
      description: 'List of upcoming performances and events',
      of: [
        {
          name: 'upcomingShow',
          title: 'Upcoming Show',
          type: 'object',
          fields: [
            {
              name: 'name',
              title: 'Show Name',
              type: 'string',
              description: 'Name or title of the event',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'venue',
              title: 'Venue',
              type: 'string',
              description: 'Name of the venue or location',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'city',
              title: 'City',
              type: 'string',
              description: 'City and state/country where the show takes place',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'date',
              title: 'Show Date',
              type: 'date',
              description: 'Date of the performance',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'poster',
              title: 'Poster',
              type: 'imageWithAlt',
              description: 'Event poster or promotional image',
            },
            {
              name: 'eventLink',
              title: 'Event Link',
              type: 'url',
              description: 'Link to tickets or event details',
            }
          ],
          preview: {
            select: {
              name: 'name',
              venue: 'venue',
              city: 'city',
              date: 'date',
              media: 'poster.image',
            },
            prepare({name, venue, city, date, media}: {
              name?: string; 
              venue?: string; 
              city?: string; 
              date?: string;
              media?: any;
            }) {
              const formattedDate = date ? new Date(date).toLocaleDateString() : 'No date'
              return {
                title: name || 'Untitled Show',
                subtitle: `${venue || 'No venue'} • ${city || 'No city'} • ${formattedDate}`,
                media,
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
      showCount: 'upcomingShows.length',
    },
    prepare({title, showCount}: {title?: string; showCount?: number}) {
      return {
        title: title || 'Upcoming Shows',
        subtitle: showCount 
          // ? `${showCount} show${showCount !== 1 ? 's' : ''} listed`
          // : 'No shows added',
      }
    },
  },
}