export interface Poem {
  id: string
  title: string
  author: string
  dynasty: string
  content: string[]
  annotation: string
  category: string
}

export interface Collection {
  id: string
  name: string
  image: string
  dynasty: string
  type: string
  description: string
  material: string
}

export interface FavoriteItem {
  id: string
  type: 'poem' | 'collection'
  itemId: string
  createdAt: string
}

export interface PoemCategory {
  id: string
  name: string
}

export interface CollectionType {
  id: string
  name: string
}
