import type { FC } from 'react'
import type { SwapiFilm } from './types'

type FilmCardPropse = {
  film: SwapiFilm
}

export const FilmCard: FC<FilmCardPropse> = ({ film }) => {
  return (
    <div className="w-full aspect-[3/2] bg-gradient-to-br from-yellow-900/80 via-orange-900/80 to-red-900/80 rounded-lg shadow-xl shadow-orange-950/50 p-4 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all overflow-hidden">
      <div className="flex flex-col items-center text-center mb-3">
        <div>
          <div className="font-semibold text-lg text-white/90 line-clamp-1">
            {film.title}
          </div>
          <div className="text-sm text-yellow-200/70">
            Released: {film.release_date ?? '—'}
          </div>
        </div>
      </div>
      <div className="flex-1 bg-black/20 rounded p-3 text-sm text-yellow-100/60 text-center flex flex-col justify-center">
        <div className="text-xs text-yellow-200/60">
          <strong>{`Director: ${film.director ?? 'n/a'} • Producer: ${film.producer ?? 'n/a'}`}</strong>
        </div>
      </div>
    </div>
  )
}
