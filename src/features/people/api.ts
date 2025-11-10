import { SWAPI_BASE_URL } from '@/constants'
import type { SwapiPeopleResources } from './types'

export const fetchPeople = async (page?: number) => {
  const url = `${SWAPI_BASE_URL}/people`
  const response = (await fetch(
    typeof page === 'number' ? `${url}?page=${page}` : url,
  ).then((res) => res.json())) as SwapiPeopleResources

  return response
}
