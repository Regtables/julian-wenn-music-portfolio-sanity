import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {
  Film, 
  Home, 
  LayoutTemplate, 
  Phone, 
  Music, 
  Disc3, 
  Video,
  Layers
} from 'lucide-react'

export default defineConfig({
  name: 'default',
  title: 'Julian Wenn Music Portfolio',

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
                    // Pages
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
                    
                    // Sections
                    S.listItem()
                      .title('Sections')
                      .icon(Layers)
                      .child(
                        S.list()
                          .title('Sections')
                          .items([
                            S.listItem()
                              .title('Hero Sections')
                              .child(
                                S.documentTypeList('heroSection')
                                  .title('Hero Sections')
                              ),
                            S.listItem()
                              .title('About Sections')
                              .child(
                                S.documentTypeList('aboutSection')
                                  .title('About Sections')
                              ),
                            S.listItem()
                              .title('Upcoming Shows Sections')
                              .child(
                                S.documentTypeList('upcomingShowsSection')
                                  .title('Upcoming Shows Sections')
                              ),
                            S.listItem()
                              .title('Featured Music Sections')
                              .child(
                                S.documentTypeList('featuredMusicSection')
                                  .title('Featured Music Sections')
                              ),
                            S.listItem()
                              .title('Album Sections')
                              .child(
                                S.documentTypeList('albumSection')
                                  .title('Album Sections')
                              ),
                            S.listItem()
                              .title('Music Videos Sections')
                              .child(
                                S.documentTypeList('musicVideosSection')
                                  .title('Music Videos Sections')
                              ),
                            S.listItem()
                              .title('Featured Gallery Sections')
                              .child(
                                S.documentTypeList('featuredGallerySection')
                                  .title('Featured Gallery Sections')
                              ),
                            S.listItem()
                              .title('Contact Sections')
                              .child(
                                S.documentTypeList('contactSection')
                                  .title('Contact Sections')
                              ),
                            S.listItem()
                              .title('Timeline Sections')
                              .child(
                                S.documentTypeList('timelineSection')
                                  .title('Timeline Sections')
                              ),
                          ]),
                      ),
                    
                    // Songs
                    S.listItem()
                      .title('Songs')
                      .icon(Music)
                      .child(
                        S.documentTypeList('song')
                          .title('All Songs')
                      ),
                    
                    // Albums
                    S.listItem()
                      .title('Albums')
                      .icon(Disc3)
                      .child(
                        S.documentTypeList('album')
                          .title('All Albums')
                      ),
                    
                    // Music Videos
                    S.listItem()
                      .title('Music Videos')
                      .icon(Video)
                      .child(
                        S.documentTypeList('musicVideo')
                          .title('All Music Videos')
                      ),
                    
                    // All Media
                    S.listItem()
                      .title('All Media')
                      .icon(Film)
                      .child(
                        S.documentTypeList('media')
                          .title('All Media')
                      ),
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