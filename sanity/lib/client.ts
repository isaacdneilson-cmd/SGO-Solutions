import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId: projectId || 'placeholder-project-id',
  dataset,
  apiVersion,
  useCdn: false, // Use fresh API reads for ISR/revalidation paths
})
