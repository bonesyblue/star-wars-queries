type Resource =
  | 'people'
  | 'planets'
  | 'films'
  | 'species'
  | 'vehicles'
  | 'starships'

export const extractIdFromUrl = (url: string, matcher: Resource): string => {
  // Match the ID before the last slash
  const match = url.match(RegExp(`/${matcher}/(\\d+)/?$`))
  return match ? match[1] : ''
}
