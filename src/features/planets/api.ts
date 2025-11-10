import { SWAPI_BASE_URL } from '@/constants'
import type { SwapiPlanetsResources } from './types'

export const fetchPlanets = async (page?: number) => {
  const url = `${SWAPI_BASE_URL}/planets`

  const response = (await fetch(
    typeof page === 'number' ? `${url}?page=${page}` : url,
  ).then((res) => res.json())) as SwapiPlanetsResources

  return response
}
