import { createFilmCollection } from '@/features/films/collections'
import { createPeopleCollection } from '@/features/people/collections'
import { createPlanetCollection } from '@/features/planets/collections'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

export function getContext() {
  const queryClient = new QueryClient()

  const filmCollection = createFilmCollection(queryClient)
  const peopleCollection = createPeopleCollection(queryClient)
  const planetCollection = createPlanetCollection(queryClient)

  return {
    filmCollection,
    peopleCollection,
    planetCollection,
    queryClient,
  }
}

export function Provider({
  children,
  queryClient,
}: {
  children: React.ReactNode
  queryClient: QueryClient
}) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
