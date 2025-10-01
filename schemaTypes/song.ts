export default {
  name: 'song',
  title: 'Song',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
    },
    {
      name: 'artwork',
      title: 'Artwork',
      type: 'imageWithAlt',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'format mm:ss'
    },
    {
      name: 'links',
      title: 'Links',
      type: 'songLinks'
    }
  ],
}
