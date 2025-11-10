export type SwapiFilm = {
  id: string
  title: string
  episode_id: number
  opening_crawl?: string
  director?: string
  producer?: string
  release_date?: string
  characters: string[]
  planets: string[]
  created: string
  edited: string
  url: string
}

export type SwapiFilmsResources = {
  count: number
  next?: string | null
  previous?: string | null
  results: SwapiFilm[]
}
