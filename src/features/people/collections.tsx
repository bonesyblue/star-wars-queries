import { extractIdFromUrl } from '@/utils/url'
import { queryCollectionOptions } from '@tanstack/query-db-collection'
import { createCollection } from '@tanstack/react-db'
import type { QueryClient } from '@tanstack/react-query'
import { fetchPeople } from './api'
import type { SwapiPerson } from './types'

export const createPeopleCollection = (queryClient: QueryClient) => {
  return createCollection(
    queryCollectionOptions({
      queryClient: queryClient,
      queryKey: ['people'],
      queryFn: async () => {
        let result: SwapiPerson[] = []
        let isNextPage = true
        let page = 1
        do {
          const response = await fetchPeople(page)
          result = result.concat(response.results)

          if (!response.next) {
            isNextPage = false
          } else {
            page += 1
          }
        } while (isNextPage)

        return result
      },
      getKey: (item) => extractIdFromUrl(item.url, 'people'),
    }),
  )
}
