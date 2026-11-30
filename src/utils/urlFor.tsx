import { client } from "@/sanity/lib/client";
import createImageUrlBuilder from '@sanity/image-url'
import { SanityImageSource } from "@sanity/image-url/lib/types/types";

// function urlFor(source){
//     return builder.image(source)
// }
const urlFor = (source: SanityImageSource) => createImageUrlBuilder(client).image(source)

export default urlFor