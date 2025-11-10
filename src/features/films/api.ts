import { SWAPI_BASE_URL } from '@/constants'
import { extractIdFromUrl } from '@/utils/url'
import type { SwapiFilmsResources } from './types'

export const fetchFilms = async () => {
  const url = `${SWAPI_BASE_URL}/films`
  const response = (await fetch(url).then((res) =>
    res.json(),
  )) as SwapiFilmsResources

  return response.results.map((film) => ({
    ...film,
    id: extractIdFromUrl(film.url, 'films'),
  }))
}
