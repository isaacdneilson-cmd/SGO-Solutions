import { defineArrayMember, defineField, defineType } from "sanity";

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    defineField({ name: "mission", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "vision", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({
      name: "values",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.min(4),
    }),
  ],
});
