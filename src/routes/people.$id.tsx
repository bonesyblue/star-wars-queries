import { extractIdFromUrl } from '@/utils/url'
import { eq, useLiveQuery } from '@tanstack/react-db'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/people/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const id = Route.useParams().id
  const { peopleCollection, planetCollection } = Route.useRouteContext()
  const {
    data: person,
    isLoading,
    isError,
  } = useLiveQuery((q) =>
    q
      .from({ people: peopleCollection })
      .where(({ people: person }) => eq(person.id, id))
      .findOne(),
  )

  const homeworld = person?.homeworld
  const planetId = extractIdFromUrl(homeworld ?? '', 'planets')
  const { data: planet, isLoading: isLoadingPlanet } = useLiveQuery((q) =>
    q
      .from({ planets: planetCollection })
      .where(({ planets: planet }) => eq(planet.id, planetId))
      .findOne(),
  )

  // Editable name state
  const [name, setName] = useState(person?.name ?? '')

  // Save handler
  async function handleSave() {
    peopleCollection.utils.writeUpsert({ ...person, name: name.trim() })
  }

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        Loading...
      </div>
    )
  }

  if (isError || !person) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-red-500">
        Failed to load person details
      </div>
    )
  }

  const avatarSrc = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=0D1117&color=fff&size=256`

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 to-indigo-950 p-6">
      <Link
        to="/people"
        className="inline-block mb-6 text-blue-200/70 hover:text-blue-200/90 transition-colors"
      >
        ← Back to People
      </Link>

      <div className="max-w-4xl mx-auto">
        {/* Header Card */}
        <div className="bg-gradient-to-br from-blue-900/80 via-indigo-900/80 to-purple-900/80 rounded-lg shadow-xl shadow-indigo-950/50 p-8 backdrop-blur-sm border border-white/10 mb-6">
          <div className="flex items-center gap-8">
            <img
              src={avatarSrc}
              alt={`${person.name} avatar`}
              className="w-32 h-32 rounded-full object-cover border-2 border-white/20"
            />
            <div>
              <div className="mb-2">
                <input
                  className="text-3xl font-bold text-white/90 bg-transparent border-b border-blue-200/40 focus:border-blue-400 outline-none px-1 py-0.5 mb-1 w-full"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-label="Person Name"
                />
                <button
                  className="ml-2 px-3 py-1 rounded bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:opacity-60 disabled:cursor-not-allowed transition"
                  onClick={handleSave}
                >
                  {'Save'}
                </button>
              </div>
              <div className="text-lg text-blue-200/70">
                Born: {person.birth_year ?? '—'}
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-6">
          {/* Physical Characteristics */}
          <div className="bg-black/20 rounded-lg p-6 backdrop-blur-sm border border-white/10">
            <h2 className="text-xl font-semibold text-white/90 mb-4">
              Physical Characteristics
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-blue-200/70">Height</dt>
                <dd className="text-white/90">
                  {person.height ? `${person.height}cm` : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Mass</dt>
                <dd className="text-white/90">
                  {person.mass ? `${person.mass}kg` : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Hair Color</dt>
                <dd className="text-white/90">{person.hair_color ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Skin Color</dt>
                <dd className="text-white/90">{person.skin_color ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Eye Color</dt>
                <dd className="text-white/90">{person.eye_color ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Gender</dt>
                <dd className="text-white/90">{person.gender ?? '—'}</dd>
              </div>
            </dl>
          </div>

          {/* Connections */}
          <div className="bg-black/20 rounded-lg p-6 backdrop-blur-sm border border-white/10">
            <h2 className="text-xl font-semibold text-white/90 mb-4">
              Connections
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-blue-200/70">Films</dt>
                <dd className="text-white/90">
                  {person.films.length} appearances
                </dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Species</dt>
                <dd className="text-white/90">
                  {person.species.length || 'Human'}
                </dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Vehicles</dt>
                <dd className="text-white/90">
                  {person.vehicles.length} owned
                </dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Starships</dt>
                <dd className="text-white/90">
                  {person.starships.length} piloted
                </dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Homeworld</dt>
                <dd className="text-white/90">
                  {isLoadingPlanet ? 'Loading...' : planet?.name}
                </dd>
              </div>
            </dl>
          </div>

          {/* Metadata */}
          <div className="col-span-2 bg-black/20 rounded-lg p-6 backdrop-blur-sm border border-white/10">
            <h2 className="text-xl font-semibold text-white/90 mb-4">
              Metadata
            </h2>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-blue-200/70">Created</dt>
                <dd className="text-white/90">
                  {new Date(person.created).toLocaleDateString()}
                </dd>
              </div>
              <div>
                <dt className="text-blue-200/70">Last Modified</dt>
                <dd className="text-white/90">
                  {new Date(person.edited).toLocaleDateString()}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}
