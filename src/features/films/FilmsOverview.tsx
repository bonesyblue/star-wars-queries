import { extractIdFromUrl } from '@/utils/url'
import { Link } from '@tanstack/react-router'
import type { FC } from 'react'
import { FilmCard } from './FilmCard'
import { useFilmsQuery } from './hooks'

export const FilmsOverview: FC = () => {
  const { data, isLoading, error } = useFilmsQuery()

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        Loading...
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-red-500">
        Failed to load films
      </div>
    )
  }

  return (
    <div className="p-6 h-full">
      <h1 className="text-2xl font-semibold mb-4">
        Films — {data?.count ?? 0}
      </h1>

      <div className="h-auto space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-fr">
          {data?.results.map((film) => (
            <Link
              to={`/films/$id`}
              params={{ id: extractIdFromUrl(film.url, 'films') }}
              key={film.url}
            >
              <FilmCard film={film} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
