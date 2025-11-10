import { queryCollectionOptions } from '@tanstack/query-db-collection'
import { createCollection } from '@tanstack/react-db'
import type { QueryClient } from '@tanstack/react-query'
import { fetchFilms } from './api'

export const createFilmCollection = (queryClient: QueryClient) =>
  createCollection(
    queryCollectionOptions({
      queryClient: queryClient,
      queryKey: ['films'],
      queryFn: fetchFilms,
      getKey: (item) => item.id,
      staleTime: Infinity,
    }),
  )
