import { SWAPI_BASE_URL } from '@/constants'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import type { SwapiPeopleResources, SwapiPerson } from './types'

export const usePeopleQuery = () => {
  const query = useInfiniteQuery<SwapiPeopleResources>({
    queryKey: ['people'],
    queryFn: async ({ pageParam: page }) => {
      const url = `${SWAPI_BASE_URL}/people?page=${page}`
      const response = (await fetch(url).then((res) =>
        res.json(),
      )) as SwapiPeopleResources

      return response
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.next) {
        return allPages.length + 1
      }
      return undefined
    },
  })

  return query
}

export const usePersonQuery = (id: string) => {
  const query = useQuery<SwapiPerson>({
    queryKey: ['person', id],
    queryFn: async () => {
      const url = `${SWAPI_BASE_URL}/people/${id}`
      const response = (await fetch(url).then((res) =>
        res.json(),
      )) as SwapiPerson
      return response
    },
  })

  return query
}
