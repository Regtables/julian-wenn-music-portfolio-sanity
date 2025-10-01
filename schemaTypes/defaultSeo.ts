export default {
  name: 'defaultSeo',
  title: 'Default SEO Settings',
  type: 'document',
  fields: [
    // Your existing fields
    {
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'titleTemplate',
      title: 'Title Template',
      type: 'string',
      description: 'Use %s to insert the page title (e.g., "%s | Site Name")',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'defaultTitle',
      title: 'Default Title',
      type: 'string',
      description: 'Used when no page-specific title is set',
    },
    {
      name: 'defaultDescription',
      title: 'Default Description',
      type: 'text',
      rows: 3,
      validation: (Rule: any) => Rule.required().min(50).max(160), // Add character limits for SEO
    },
    {
      name: 'defaultOgImage',
      title: 'Default Social Share Image',
      type: 'imageWithAlt',
      description: 'Recommended size: 1200x630 pixels',
    },
    {
      name: 'siteUrl',
      title: 'Site URL',
      type: 'url',
      description: "Your website's main URL (e.g., https://anothertale.com)",
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'socialHandles',
      title: 'Social Media Handles',
      type: 'object',
      fields: [
        {
          name: 'instagram',
          title: 'Instagram Handle',
          type: 'string',
          description: 'Without the @ symbol'
        },
        {
          name: 'facebook',
          title: 'Facebook Page URL',
          type: 'url'
        },
        {
          name: 'pinterest',
          title: 'Pinterest Handle',
          type: 'string'
        }
      ]
    },
    {
      name: 'organization',
      title: 'Organization Information',
      type: 'object',
      description: 'Used for Google Knowledge Graph',
      fields: [
        {
          name: 'name',
          title: 'Legal Name',
          type: 'string'
        },
        {
          name: 'logo',
          title: 'Organization Logo',
          type: 'imageWithAlt',
          description: 'Minimum 112x112px, transparent background recommended'
        },
        {
          name: 'foundingDate',
          title: 'Founded Date',
          type: 'date'
        }
      ]
    },
    {
      name: 'verification',
      title: 'Site Verification',
      type: 'object',
      fields: [
        {
          name: 'google',
          title: 'Google Search Console',
          type: 'string',
          description: 'Meta tag verification code'
        },
        {
          name: 'pinterest',
          title: 'Pinterest Verification',
          type: 'string',
          description: 'Meta tag verification code'
        }
      ]
    },
    {
      name: 'robotsDirectives',
      title: 'Robots Directives',
      type: 'object',
      description: 'Default robot behavior for your site',
      fields: [
        {
          name: 'index',
          title: 'Allow Indexing',
          type: 'boolean',
          initialValue: true
        },
        {
          name: 'follow',
          title: 'Allow Following',
          type: 'boolean',
          initialValue: true
        }
      ]
    }
  ]
}