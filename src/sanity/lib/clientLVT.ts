import { createClient } from 'next-sanity'

import { apiVersion } from '../env'

export const clientLVT = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID_LVT,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET_LVT,
  apiVersion,
  useCdn: true, // Set to false if statically generating pages, using ISR or tag-based revalidation
})
