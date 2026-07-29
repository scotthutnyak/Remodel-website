import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "address", title: "Address", type: "string" }),
    defineField({ name: "hours", title: "Business Hours", type: "string" }),
    defineField({ name: "yearsInBusiness", title: "Years in Business", type: "number" }),
    defineField({ name: "licenseNumber", title: "License Number", type: "string" }),
    defineField({ name: "insuranceInfo", title: "Insurance Information", type: "text", rows: 2 }),
    defineField({ name: "warrantyInfo", title: "Warranty Information", type: "text", rows: 3 }),
    defineField({
      name: "financingAvailable",
      title: "Financing Available",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "financingDetails", title: "Financing Details", type: "text", rows: 3 }),
    defineField({
      name: "brandsWeWorkWith",
      title: "Brands & Suppliers",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "facebookUrl", title: "Facebook URL", type: "url" }),
    defineField({ name: "instagramUrl", title: "Instagram URL", type: "url" }),
    defineField({ name: "houzzUrl", title: "Houzz URL", type: "url" }),
    defineField({ name: "googleReviewsUrl", title: "Google Reviews URL", type: "url" }),
  ],
});
