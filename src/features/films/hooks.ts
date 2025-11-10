import { SWAPI_BASE_URL } from '@/constants'
import { useQuery } from '@tanstack/react-query'
import { fetchFilms } from './api'
import type { SwapiFilm } from './types'

export const useFilmsQuery = () => {
  const query = useQuery<SwapiFilm[]>({
    queryKey: ['films'],
    queryFn: fetchFilms,
  })
  return query
}

export const useFilmQuey = (id: string) => {
  const query = useQuery<SwapiFilm>({
    queryKey: ['film', id],
    queryFn: async () => {
      const url = `${SWAPI_BASE_URL}/films/${id}`
      const response = (await fetch(url).then((res) => res.json())) as SwapiFilm
      return response
    },
  })

  return query
}
