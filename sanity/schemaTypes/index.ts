import { type SchemaTypeDefinition } from 'sanity'
import { aboutPageType } from './aboutPage'
import { contactInfoType } from './contactInfo'
import { footerType } from './footer'
import { homePageType } from './homePage'
import { navigationType } from './navigation'
import { serviceType } from './service'
import { testimonialType } from './testimonial'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    homePageType,
    serviceType,
    aboutPageType,
    testimonialType,
    contactInfoType,
    navigationType,
    footerType,
  ],
}
