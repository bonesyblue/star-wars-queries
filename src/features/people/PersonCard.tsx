import type { FC } from 'react'
import type { SwapiPerson } from './types'

type PersonCardProps = {
  person: SwapiPerson
}

export const PersonCard: FC<PersonCardProps> = ({ person }) => {
  // SWAPI doesn't provide avatars; use a generated avatar service keyed by name.
  // ui-avatars provides a small-profile image that fits this demo.
  const avatarSrc = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=0D1117&color=fff&size=128`

  return (
    <div className="w-full aspect-[1] bg-gradient-to-br from-blue-900/80 via-indigo-900/80 to-purple-900/80 rounded-lg shadow-xl shadow-indigo-950/50 p-4 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all overflow-hidden">
      <div className="h-full flex flex-col">
        <div className="flex flex-col items-center text-center mb-3">
          <img
            src={avatarSrc}
            alt={`${person.name} avatar`}
            className="w-16 h-16 rounded-full object-cover mb-3 border-2 border-white/20"
          />
          <div>
            <div className="font-semibold text-lg text-white/90 line-clamp-1">
              {person.name}
            </div>
            <div className="text-sm text-blue-200/70">
              born: {person.birth_year ?? '—'}
            </div>
          </div>
        </div>
        <div className="flex-1 bg-black/20 rounded p-3 text-sm text-blue-100/60 text-center flex flex-col justify-center">
          <div className="text-xs text-blue-200/60">
            <strong>Height:</strong> {person.height ?? 'n/a'} •{' '}
            <strong>Mass:</strong> {person.mass ?? 'n/a'}
          </div>
        </div>
      </div>
    </div>
  )
}
