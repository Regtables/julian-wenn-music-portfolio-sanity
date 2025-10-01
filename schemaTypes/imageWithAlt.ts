export default {
  name: 'imageWithAlt',
  title: 'Image',
  type: 'object',
  fields: [
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true
      }
    },
    {
      name: 'alt',
      title: 'Alt',
      type: 'string'
    }
  ],
  preview: {
    select: {
      media: 'image',
      subtitle: 'alt'
    },
    prepare: ({ subtitle, media } : { subtitle: string, media: string }) => {
      return {
        subtitle,
        media
      }
    }
  }
}