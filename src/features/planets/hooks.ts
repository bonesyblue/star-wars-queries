import { SWAPI_BASE_URL } from '@/constants'
import { useQuery } from '@tanstack/react-query'
import type { SwapiPlanet } from './types'

export const usePlanetQuery = (id: string, enabled: boolean) => {
  const query = useQuery<SwapiPlanet>({
    queryKey: ['planet', id],
    queryFn: async () => {
      const url = `${SWAPI_BASE_URL}/planets/${id}`
      const response = (await fetch(url).then((res) =>
        res.json(),
      )) as SwapiPlanet
      return response
    },
    enabled,
  })

  return query
}
