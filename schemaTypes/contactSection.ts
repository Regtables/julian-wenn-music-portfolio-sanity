import { baseSection } from "./baseSection";

export default {
  name: 'contactSection',
  title: 'Contact Section',
  type: 'document',
  fields: [
    ...baseSection.fields,
    {
      name: 'image',
      title: "Image",
      type: 'imageWithAlt'
    },
    {
      name:'text',
      title: 'Text',
      type: 'text'
    }
  ]
}