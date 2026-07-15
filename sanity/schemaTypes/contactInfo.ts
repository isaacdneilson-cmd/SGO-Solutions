import { defineField, defineType } from "sanity";

export const contactInfoType = defineType({
  name: "contactInfo",
  title: "Contact Information",
  type: "document",
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "officeName", type: "string" }),
    defineField({ name: "officeAddress", type: "text", rows: 2 }),
    defineField({
      name: "mapEmbedUrl",
      title: "Google Map Embed URL",
      type: "url",
      description: "Paste a Google Maps embed URL to display an interactive map.",
    }),
  ],
});
