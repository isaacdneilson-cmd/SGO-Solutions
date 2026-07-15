import type {StructureResolver} from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.documentTypeListItem('homePage').title('Home Page'),
      S.documentTypeListItem('aboutPage').title('About Page'),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('testimonial').title('Testimonials'),
      S.documentTypeListItem('contactInfo').title('Contact Information'),
      S.documentTypeListItem('navigation').title('Navigation'),
      S.documentTypeListItem('footer').title('Footer'),
      ...S.documentTypeListItems().filter(
        (item) =>
          ![
            'homePage',
            'aboutPage',
            'service',
            'testimonial',
            'contactInfo',
            'navigation',
            'footer',
          ].includes(item.getId() ?? '')
      ),
    ])
