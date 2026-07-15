import { defineField, defineType } from "sanity";

export const footerType = defineType({
  name: "footer",
  title: "Footer",
  type: "document",
  fields: [
    defineField({ name: "tagline", type: "string" }),
    defineField({ name: "copyrightText", type: "string" }),
  ],
});
