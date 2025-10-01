import { baseSection } from "./baseSection";

export default {
  name: 'heroSection',
  title: 'Hero Section',
  type: 'document',
  fields: [
    ...baseSection.fields,
    {
      name: 'backgroundImageDesktop',
      title: 'BackGround Image Desktop',
      type: 'reference',
      to: [{ type: 'media' }]
    },
    {
      name: 'backgroundImageMobile',
      title: 'BackGround Image Mobile',
      type: 'reference',
      to: [{ type: 'media' }]
    },
    {
      name: 'shortBio',
      title: 'Short Biography',
      type: 'text'
    },
  ]
}