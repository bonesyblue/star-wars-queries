import { extractIdFromUrl } from '@/utils/url'
import { queryCollectionOptions } from '@tanstack/query-db-collection'
import { createCollection } from '@tanstack/react-db'
import type { QueryClient } from '@tanstack/react-query'
import { fetchPlanets } from './api'
import type { SwapiPlanet } from './types'

export const createPlanetCollection = (queryClient: QueryClient) => {
  return createCollection(
    queryCollectionOptions({
      queryClient: queryClient,
      queryKey: ['planets'],
      queryFn: async () => {
        let result: SwapiPlanet[] = []
        let isNextPage = true
        let page = 1
        do {
          const response = await fetchPlanets(page)
          result = result.concat(
            response.results.map((planet) => ({
              ...planet,
              id: extractIdFromUrl(planet.url, 'planets'),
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
    }),
  )
}
