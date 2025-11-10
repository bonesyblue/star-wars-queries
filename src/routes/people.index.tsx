import { fetchPeople } from '@/features/people/api'
import { PersonCard } from '@/features/people/PersonCard'
import { extractIdFromUrl } from '@/utils/url'
import { useLiveQuery } from '@tanstack/react-db'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/people/')({
  component: PeopleRoute,
})

function PeopleRoute() {
  const { peopleCollection } = Route.useRouteContext()
  const { isLoading, data, isError } = useLiveQuery((q) =>
    q.from({ people: peopleCollection }),
  )
  const [page, setPage] = useState(1)
  const [isLoadMoreVisible, setIsLoadMoreVisible] = useState(true)

  const handleLoadMore = async () => {
    const response = await fetchPeople(page + 1)

    if (response.next) {
      setPage((prevPage) => prevPage + 1)
      setIsLoadMoreVisible(true)
    } else {
      setIsLoadMoreVisible(false)
    }

    peopleCollection.utils.writeBatch(() => {
      response.results.forEach((person) => {
        peopleCollection.utils.writeUpsert(person)
      })
    })
  }

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        Loading...
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-red-500">
        Failed to load people
      </div>
    )
  }

  return (
    <div className="p-6 h-full">
      <h1 className="text-2xl font-semibold mb-4">
        People — {data?.length ?? 0}
      </h1>

      <div className="h-auto space-y-6">
        <div className="grid grid-cols-5 gap-4 auto-rows-fr">
          {data?.map((person) => (
            <Link
              to={`/people/$id`}
              params={{ id: extractIdFromUrl(person.url, 'people') }}
              key={person.url}
            >
              <PersonCard person={person} />
            </Link>
          ))}
        </div>
        {isLoadMoreVisible && (
          <div className="flex justify-center">
            <button
              onClick={handleLoadMore}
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
