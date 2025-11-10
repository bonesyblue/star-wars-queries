import { FilmsOverview } from '@/features/films/FilmsOverview'
import { useLiveQuery } from '@tanstack/react-db'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const { filmCollection } = Route.useRouteContext()
  const { data, isLoading, isError } = useLiveQuery((q) =>
    q.from({ films: filmCollection }),
  )

  return <FilmsOverview data={data} isLoading={isLoading} isError={isError} />
}
