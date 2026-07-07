const FAVORITES_KEY = 'moyun_favorites'

export interface FavoritesStorage {
  poems: string[]
  collections: string[]
}

export function getFavorites(): FavoritesStorage {
  try {
    const data = localStorage.getItem(FAVORITES_KEY)
    return data ? JSON.parse(data) : { poems: [], collections: [] }
  } catch {
    return { poems: [], collections: [] }
  }
}

export function saveFavorites(data: FavoritesStorage): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(data))
  } catch {
    console.error('Failed to save favorites')
  }
}

export function addPoemFavorite(id: string): void {
  const favorites = getFavorites()
  if (!favorites.poems.includes(id)) {
    favorites.poems.push(id)
    saveFavorites(favorites)
  }
}

export function removePoemFavorite(id: string): void {
  const favorites = getFavorites()
  favorites.poems = favorites.poems.filter(itemId => itemId !== id)
  saveFavorites(favorites)
}

export function addCollectionFavorite(id: string): void {
  const favorites = getFavorites()
  if (!favorites.collections.includes(id)) {
    favorites.collections.push(id)
    saveFavorites(favorites)
  }
}

export function removeCollectionFavorite(id: string): void {
  const favorites = getFavorites()
  favorites.collections = favorites.collections.filter(itemId => itemId !== id)
  saveFavorites(favorites)
}

export function isPoemFavorite(id: string): boolean {
  const favorites = getFavorites()
  return favorites.poems.includes(id)
}

export function isCollectionFavorite(id: string): boolean {
  const favorites = getFavorites()
  return favorites.collections.includes(id)
}
