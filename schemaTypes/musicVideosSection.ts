import { baseSection } from "./baseSection";

export default {
  name: 'musicVideosSection',
  title: 'Music Videos Section',
  type: 'document',
  fields: [
    ...baseSection.fields,
    {
      name: 'musicVideos',
      title: 'Music Videos',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'musicVideo' }]}]
    }
  ]
}