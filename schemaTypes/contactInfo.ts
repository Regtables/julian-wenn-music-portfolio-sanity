export default {
  name: 'contactInfo',
  title: 'Contact Info',
  type: 'document',
  fields: [
    {
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule: any) => Rule.email(),
    },
    {
      name: 'phone',
      title: 'Phone',
      type: 'string',
    },
    {
      name: 'address',
      title: 'Address',
      type: 'text',
    },
    {
      name: 'workingHours',
      title: 'Working Hours',
      type: 'string',
    },
    {
      name: 'socialMedia',
      title: 'Social Media',
      type: 'object',
      fields: [
        {
          name: 'instagram',
          title: 'Instagram',
          type: 'url',
        },
        {
          name: 'facebook',
          title: 'Facebook',
          type: 'url',
        },
        {
          name: 'youtube',
          title: 'YouTube',
          type: 'url',
        },
        {
          name: 'spotify',
          title: 'Spotify',
          type: 'url',
        },
        {
          name: 'appleMusic',
          title: 'Apple Music',
          type: 'url',
        },
        {
          name: 'youtubeMusic',
          title: 'YouTube Music',
          type: 'url',
        },
        {
          name: 'soundcloud',
          title: 'SoundCloud',
          type: 'url',
        },
        {
          name: 'bandcamp',
          title: 'Bandcamp',
          type: 'url',
        },
        // {
        //   name: 'deezer',
        //   title: 'Deezer',
        //   type: 'url',
        // },
        // {
        //   name: 'twitter',
        //   title: 'Twitter',
        //   type: 'url',
        // },
        // {
        //   name: 'tiktok',
        //   title: 'TikTok',
        //   type: 'url',
        // },
      ],
    },
  ],
}
