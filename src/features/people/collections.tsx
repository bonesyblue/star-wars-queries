import { extractIdFromUrl } from '@/utils/url'
import { queryCollectionOptions } from '@tanstack/query-db-collection'
import { createCollection } from '@tanstack/react-db'
import type { QueryClient } from '@tanstack/react-query'
import { fetchPeople } from './api'

export const createPeopleCollection = (queryClient: QueryClient) => {
  return createCollection(
    queryCollectionOptions({
      queryClient: queryClient,
      queryKey: ['people'],
      queryFn: async () => {
        const response = await fetchPeople()
        return response.results
      },
      getKey: (item) => extractIdFromUrl(item.url, 'people'),
    }),
  )
}
