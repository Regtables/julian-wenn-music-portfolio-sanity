import {basePage} from './basePage'

export default {
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    {
      name: 'heroSection',
      title: 'Hero Section',
      type: 'reference',
      to: [{type: 'heroSection'}],
    },
    {
      name: 'aboutSection',
      title: 'About Section',
      type: 'reference',
      to: [{type: 'aboutSection'}],
    },
    {
      name: 'upcomingShowsSection',
      title: 'Upcoming Shows Section',
      type: 'reference',
      to: [{type: 'upcomingShowsSection'}],
    },
    {
      name: 'featuredMusicSection',
      title: 'Featured Music Section',
      type: 'reference',
      to: [{type: 'featuredMusicSection'}],
    },
    {
      name: 'albumSection',
      title: 'Album Section',
      type: 'reference',
      to: [{type: 'albumSection'}],
    },
    {
      name: 'musicVideosSection',
      title: 'Music Videos Section',
      type: 'reference',
      to: [{type: 'musicVideosSection'}],
    },
    {
      name: 'featuredGallerySection',
      title: 'Featured Gallery Section',
      type: 'reference',
      to: [{type: 'featuredGallerySection'}],
    },
    {
      name: 'contactSection',
      title: 'Contact Section',
      type: 'reference',
      to: [{type: 'contactSection'}],
    },
    ...basePage.fields,
  ],
}
