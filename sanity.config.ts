import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {Film, Home, LayoutTemplate, Phone} from 'lucide-react'

export default defineConfig({
  name: 'default',
  title: 'Julain Wenn Music Porfolio',

  projectId: 'm4e8pq15',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Dashboard')
          .items([
            // Content Section
            S.listItem()
              .title('Content')
              .icon(LayoutTemplate)
              .child(
                S.list()
                  .title('Content')
                  .items([
                    S.listItem()
                      .title('Pages')
                      .icon(LayoutTemplate)
                      .child(
                        S.list()
                          .title('Pages')
                          .items([
                            S.listItem()
                              .title('Home Page')
                              .icon(Home)
                              .child(S.document().schemaType('homePage').documentId('homePage')),
                          ]),
                      ),
                    S.listItem()
                      .title('All Media')
                      .icon(Film)
                      .child(
                        S.documentTypeList('media')
                          .title('All Media')
                      )
                  ]),
              ),
            
            // Information Section
            S.listItem()
              .title('Information')
              .icon(Phone)
              .child(
                S.list()
                  .title('Information')
                  .items([
                    S.listItem()
                      .title('Contact Info')
                      .icon(Phone)
                      .child(S.document().schemaType('contactInfo').documentId('contactInfo')),
                  ]),
              ),
          ]),
          
        
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})