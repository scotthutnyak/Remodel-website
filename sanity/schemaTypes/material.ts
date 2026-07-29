import { defineField, defineType } from "sanity";

export const material = defineType({
  name: "material",
  title: "Material",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "materialType",
      title: "Material Type",
      type: "string",
      options: {
        list: [
          { title: "Granite", value: "granite" },
          { title: "Quartz", value: "quartz" },
          { title: "Quartzite", value: "quartzite" },
          { title: "Marble", value: "marble" },
          { title: "Other", value: "other" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", title: "Alt text", type: "string", validation: (r) => r.required() }],
        },
      ],
    }),
    defineField({
      name: "advantages",
      title: "Advantages",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "maintenance",
      title: "Maintenance Information",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "commonUses",
      title: "Common Uses",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
});
