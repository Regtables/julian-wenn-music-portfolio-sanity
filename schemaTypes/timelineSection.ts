export default {
  name: 'timelineSection',
  title: 'Timeline Section',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'timeline',
      title: 'Timeline',
      type: 'array',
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
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
            },
            {
              name: 'images',
              title: 'Images',
              type: 'array',
              of: [{type: 'reference', to: [{type: 'media'}]}],
            },
          ],
        },
      ],
    },
  ],
}
