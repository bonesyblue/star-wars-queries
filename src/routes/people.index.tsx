import { usePeopleQuery } from '@/features/people/hooks'
import { PersonCard } from '@/features/people/PersonCard'
import { extractIdFromUrl } from '@/features/people/types'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/people/')({
  component: PeopleRoute,
})

function PeopleRoute() {
  const { isLoading, data, error, fetchNextPage, hasNextPage } =
    usePeopleQuery()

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
        Failed to load people
      </div>
    )
  }

  return (
    <div className="p-6 h-full">
      <h1 className="text-2xl font-semibold mb-4">
        People — {data?.pages[0].count ?? 0}
      </h1>

      <div className="h-auto space-y-6">
        <div className="grid grid-cols-5 gap-4 auto-rows-fr">
          {data?.pages
            .flatMap((page) => page.results)
            .map((person) => (
              <Link
                to={`/people/$id`}
                params={{ id: extractIdFromUrl(person.url, 'people') }}
                key={person.url}
              >
                <PersonCard person={person} />
              </Link>
            ))}
        </div>

        {hasNextPage && (
          <div className="flex justify-center">
            <button
              onClick={() => fetchNextPage()}
              className="px-6 py-2 rounded-lg bg-blue-900/50 hover:bg-blue-800/50 text-white/90 font-medium border border-white/10 hover:border-white/20 transition-all shadow-lg"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
