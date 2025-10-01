import {Film} from 'lucide-react'
import {Rule} from 'sanity'

type MediaDocument = {
  _type: 'media'
  mediaType: 'image' | 'video' | 'youtube'
}

export default {
  name: 'media',
  title: 'Media',
  type: 'document',
  icon: Film,
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title'
    },
    {
      name: 'mediaType',
      type: 'string',
      title: 'Media Type',
      options: {
        list: [
          {title: 'Image', value: 'image'},
          {title: 'Video File', value: 'video'},
          {title: 'YouTube Video', value: 'youtube'}
        ],
        layout: 'radio'
      }
    },
    {
      name: 'image',
      type: 'imageWithAlt',
      title: 'Image',
      hidden: ({ document } : { document?: MediaDocument }) => document?.mediaType !== 'image'
    },
    // Keep existing videoFile for WebM (maintain backward compatibility)
    {
      name: 'videoFile',
      type: 'file',
      title: 'Video File (WebM)',
      hidden: ({document} : { document?: MediaDocument}) => document?.mediaType !== 'video',
      options: {
        accept: 'video/webm'
      },
      description: 'WebM format for better compression (desktop browsers)'
    },
    // Add new MP4 field
    {
      name: 'videoFileMp4',
      type: 'file',
      title: 'Video File (MP4)',
      hidden: ({document} : { document?: MediaDocument}) => document?.mediaType !== 'video',
      options: {
        accept: 'video/mp4'
      },
      description: 'MP4 format required for iOS compatibility'
    },
    {
      name: 'youtubeUrl',
      type: 'url',
      title: 'YouTube URL',
      hidden: ({document} : { document?: MediaDocument}) => document?.mediaType !== 'youtube',
      validation: (Rule: Rule) => Rule.custom((url: string) => {
        if (typeof url === 'undefined') return true
        return url.includes('youtube.com') || url.includes('youtu.be') 
          ? true 
          : 'Please provide a valid YouTube URL'
      }),
      description: 'For larger videos, YouTube is recommended (3mb+)'
    }
  ],
  preview: {
    select: {
      title: 'title',
      mediaType: 'mediaType',
      imageAsset: 'image.image.asset'
    },
    prepare(selection: { 
      title: string; 
      mediaType: string; 
      imageAsset?: any;
    }) {
      const { title, mediaType, imageAsset } = selection
      
      return {
        title: title,
        subtitle: `Type: ${mediaType}`,
        media: mediaType === 'image' ? imageAsset : undefined
      }
    }
  }
}