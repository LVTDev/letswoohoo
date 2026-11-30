import { ProjectsIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const proyectosType = defineType({
  name: "proyectos",
  title: "Proyectos",
  type: "document",
  icon: ProjectsIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
    }),
    defineField({
      name: "description",
      type: "string",
    }),
    defineField({
      name: "mainImage",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alternative text",
        }),
      ],
    }),
    defineField({
      name: "mainImages",
      type: "array",
      of: [defineArrayMember({ type: "image" })],
    }),
    defineField({
      name: "secondaryImages",
      type: "array",
      of: [defineArrayMember({ type: "image" })],
    }),
    defineField({
      name: "video",
      title: "Video URL",
      type: "string",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "description",
      media: "mainImage",
    },
    prepare(selection) {
      return { ...selection };
    },
  },
});