import createImageUrlBuilder from "@sanity/image-url";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";

import { dataset, projectId } from "../env";

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset });
const builderProyectos = createImageUrlBuilder({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID_LVT!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET_LVT!,
});

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source);
};
export const urlForProyectos = (source: SanityImageSource) => {
  return builderProyectos.image(source);
};
