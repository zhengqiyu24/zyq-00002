import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  getFavorites,
  saveFavorites,
  addPoemFavorite,
  removePoemFavorite,
  addCollectionFavorite,
  removeCollectionFavorite
} from '@/utils/storage'

const storedData = getFavorites()

export const useFavoritesStore = defineStore('favorites', () => {
  const poemIds = ref<string[]>(storedData.poems)
  const collectionIds = ref<string[]>(storedData.collections)

  const poemCount = computed(() => poemIds.value.length)
  const collectionCount = computed(() => collectionIds.value.length)

  function togglePoemFavorite(id: string): void {
    const index = poemIds.value.indexOf(id)
    if (index === -1) {
      poemIds.value.push(id)
      addPoemFavorite(id)
    } else {
      poemIds.value.splice(index, 1)
      removePoemFavorite(id)
    }
  }

  function toggleCollectionFavorite(id: string): void {
    const index = collectionIds.value.indexOf(id)
    if (index === -1) {
      collectionIds.value.push(id)
      addCollectionFavorite(id)
    } else {
      collectionIds.value.splice(index, 1)
      removeCollectionFavorite(id)
    }
  }

  function isPoemFavorite(id: string): boolean {
    return poemIds.value.includes(id)
  }

  function isCollectionFavorite(id: string): boolean {
    return collectionIds.value.includes(id)
  }

  function clearAll(): void {
    poemIds.value = []
    collectionIds.value = []
    saveFavorites({ poems: [], collections: [] })
  }

  function save(): void {
    saveFavorites({ poems: poemIds.value, collections: collectionIds.value })
  }

  return {
    poemIds,
    collectionIds,
    poemCount,
    collectionCount,
    togglePoemFavorite,
    toggleCollectionFavorite,
    isPoemFavorite,
    isCollectionFavorite,
    clearAll,
    save
  }
})
