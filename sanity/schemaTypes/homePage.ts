import { defineArrayMember, defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      fields: [
        defineField({ name: "eyebrow", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "headline", type: "text", rows: 2, validation: (rule) => rule.required() }),
        defineField({ name: "subheadline", type: "text", rows: 3, validation: (rule) => rule.required() }),
        defineField({ name: "primaryCtaLabel", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "primaryCtaHref", type: "string", initialValue: "/services" }),
        defineField({ name: "secondaryCtaLabel", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "secondaryCtaHref", type: "string", initialValue: "/contact" }),
        defineField({ name: "backgroundImage", type: "image", options: { hotspot: true } }),
      ],
    }),
    defineField({ name: "whySgoHeading", type: "string", initialValue: "Why SGO" }),
    defineField({
      name: "whySgoItems",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", type: "string" }),
            defineField({ name: "description", type: "text", rows: 2 }),
          ],
        }),
      ],
      validation: (rule) => rule.min(3).max(3),
    }),
    defineField({ name: "servicesPreviewHeading", type: "string" }),
    defineField({ name: "servicesPreviewIntro", type: "text", rows: 2 }),
    defineField({ name: "industriesHeading", type: "string" }),
    defineField({ name: "industries", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "testimonialsHeading", type: "string" }),
    defineField({ name: "ctaHeading", type: "string" }),
    defineField({ name: "ctaBody", type: "text", rows: 2 }),
    defineField({ name: "ctaButtonLabel", type: "string" }),
    defineField({ name: "ctaButtonHref", type: "string", initialValue: "/contact" }),
  ],
  preview: {
    select: {
      title: "hero.headline",
    },
  },
});
