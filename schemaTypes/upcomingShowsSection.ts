import { baseSection } from './baseSection'

export default {
  name: 'upcomingShowsSection',
  title: 'Upcoming Shows Section',
  type: 'document',
  fields: [
    ...baseSection.fields,
    {
      name: 'upcomingShows',
      title: 'Upcoming Shows',
      type: 'array',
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
            },
            {
              name: 'venue',
              title: 'Venue',
              type: 'string',
            },
            {
              name: 'city',
              title: 'City',
              type: 'string',
            },
            {
              name: 'date',
              title: 'Show Date',
              type: 'date',
            },
            {
              name: 'poster',
              title: 'Poster',
              type: 'imageWithAlt',
            },
            {
              name: 'eventLink',
              title: 'Event Link',
              type: 'url'
            }
          ],
        },
      ],
    },
  ],
}
