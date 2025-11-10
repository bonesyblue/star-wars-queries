import { eq, useLiveQuery } from '@tanstack/react-db'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/films/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { filmCollection } = Route.useRouteContext()
  const id = Route.useParams().id
  const {
    data: film,
    isLoading,
    isError,
  } = useLiveQuery((q) =>
    q
      .from({ films: filmCollection })
      .where(({ films: film }) => eq(film.id, id))
      .findOne(),
  )

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        Loading...
      </div>
    )
  }

  if (isError || !film) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-red-500">
        Failed to load film
      </div>
    )
  }

  const avatarSrc = `https://ui-avatars.com/api/?name=${encodeURIComponent(film.title)}&background=0D1117&color=fff&size=256`

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-950 to-orange-950 p-6">
      <Link
        to="/"
        className="inline-block mb-6 text-yellow-200/70 hover:text-yellow-200/90 transition-colors"
      >
        ← Back to Films
      </Link>

      <div className="max-w-4xl mx-auto">
        {/* Header Card (uses FilmCard styling) */}
        <div className="bg-gradient-to-br from-yellow-900/80 via-orange-900/80 to-red-900/80 rounded-lg shadow-xl shadow-orange-950/50 p-6 backdrop-blur-sm border border-white/10 mb-6">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <img
              src={avatarSrc}
              alt={`${film.title} avatar`}
              className="w-32 h-32 rounded-full object-cover border-2 border-white/20"
            />

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white/95">{film.title}</h1>
              <div className="text-sm text-yellow-200/80 mt-1">
                Episode {film.episode_id} • Released {film.release_date ?? '—'}
              </div>

              <div className="mt-4 text-sm text-yellow-100/80">
                <strong>Director:</strong> {film.director ?? 'n/a'} •{' '}
                <strong>Producer:</strong> {film.producer ?? 'n/a'}
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-black/20 rounded-lg p-6 backdrop-blur-sm border border-white/10">
            <h2 className="text-xl font-semibold text-white/90 mb-4">
              Opening Crawl
            </h2>
            <div className="text-sm leading-relaxed text-yellow-200/70">
              <pre className="whitespace-pre-wrap">{film.opening_crawl}</pre>
            </div>
          </div>

          <div className="bg-black/20 rounded-lg p-6 backdrop-blur-sm border border-white/10 grid grid-cols-2 gap-6">
            <div>
              <dt className="text-xs text-yellow-200/70">Characters</dt>
              <dd className="font-medium text-white/90">
                {film.characters?.length ?? 0}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-yellow-200/70">Planets</dt>
              <dd className="font-medium text-white/90">
                {film.planets?.length ?? 0}
              </dd>
            </div>
          </div>

          <div className="bg-black/20 rounded-lg p-6 backdrop-blur-sm border border-white/10">
            <h2 className="text-xl font-semibold text-white/90 mb-4">
              Metadata
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-yellow-200/70">Created</dt>
                <dd className="text-white/90">
                  {new Date(film.created).toLocaleDateString()}
                </dd>
              </div>
              <div>
                <dt className="text-yellow-200/70">Last Modified</dt>
                <dd className="text-white/90">
                  {new Date(film.edited).toLocaleDateString()}
                </dd>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
