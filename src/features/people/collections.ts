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
          result = result.concat(
            response.results.map((person) => ({
              ...person,
              id: extractIdFromUrl(person.url, 'people'),
            })),
          )

          if (!response.next) {
            isNextPage = false
          } else {
            page += 1
          }
        } while (isNextPage)

        return result
      },
      getKey: (item) => item.id,
      staleTime: Infinity,
      onUpdate: async ({ transaction }) => {
        const mutation = transaction.mutations[0]
        try {
          // Mock API call delay
          const updatedUser = await new Promise((r) =>
            setTimeout(() => r(mutation.changes), 1000),
          )

          console.log('User update complete ✅', updatedUser)

          // Mock error
          // throw new Error('Simulated API error')
        } catch (error) {
          // Transaction will automatically rollback optimistic changes
          console.error('Update failed, rolling back:', error)
          throw error
        }
      },
    }),
  )
}
