import { defineField, defineType } from "sanity";

export const banner = defineType({
  name: "banner",
  title: "Promotional Banner",
  type: "document",
  fields: [
    defineField({
      name: "message",
      title: "Message",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "linkLabel",
      title: "Link Label",
      type: "string",
    }),
    defineField({
      name: "linkHref",
      title: "Link URL",
      type: "string",
    }),
    defineField({
      name: "active",
      title: "Active",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
    }),
    defineField({
      name: "endDate",
      title: "End Date",
      type: "date",
    }),
  ],
});
