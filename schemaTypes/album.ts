export default {
  name: 'album',
  title: 'Album',
  type: 'document',
  fields: [
    {
      name: 'albumTitle',
      title: 'Ablum Title',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Ablum Description',
      type: 'text',
    },
    {
      name: 'artwork',
      title: 'Ablum Artwork',
      type: 'imageWithAlt',
    },
    {
      name: 'listenLinks',
      title: 'Listen Links',
      type: 'songLinks',
    },
    {
      name: 'trackList',
      title: 'Track List',
      type: 'array',
      of: [{type: 'reference', to: [{ type: 'song' }]}],
    },
  ],
}
