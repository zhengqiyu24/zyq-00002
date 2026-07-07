<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'
import { getPoemById } from '@/api/poems'
import { getCollectionById } from '@/api/collections'
import type { Poem, Collection } from '@/types'
import PoemCard from '@/components/specific/PoemCard.vue'
import CollectionCard from '@/components/specific/CollectionCard.vue'

const router = useRouter()
const favoritesStore = useFavoritesStore()

const activeTab = ref<'poems' | 'collections'>('poems')
const poemsLoading = ref(false)
const collectionsLoading = ref(false)

const favoritePoems = computed(async (): Promise<Poem[]> => {
  poemsLoading.value = true
  const poems = await Promise.all(
    favoritesStore.favoritePoemIds.map(id => getPoemById(id))
  )
  poemsLoading.value = false
  return poems.filter(Boolean) as Poem[]
})

const favoriteCollections = computed(async (): Promise<Collection[]> => {
  collectionsLoading.value = true
  const collections = await Promise.all(
    favoritesStore.favoriteCollectionIds.map(id => getCollectionById(id))
  )
  collectionsLoading.value = false
  return collections.filter(Boolean) as Collection[]
})

const poemsCount = computed(() => favoritesStore.favoritePoemIds.length)
const collectionsCount = computed(() => favoritesStore.favoriteCollectionIds.length)

async function handleTabChange(tab: 'poems' | 'collections'): Promise<void> {
  activeTab.value = tab
}
</script>

<template>
  <div class="favorites">
    <div class="favorites__header">
      <h1 class="page-title">我的收藏</h1>
      <p class="favorites__subtitle">收藏您喜爱的诗词与藏品</p>
    </div>
    
    <div class="favorites__container container">
      <div class="favorites__tabs">
        <button
          :class="[
            'favorites__tab',
            { 'favorites__tab--active': activeTab === 'poems' }
          ]"
          @click="handleTabChange('poems')"
        >
          <span>诗词</span>
          <span class="favorites__tab-count">{{ poemsCount }}</span>
        </button>
        <button
          :class="[
            'favorites__tab',
            { 'favorites__tab--active': activeTab === 'collections' }
          ]"
          @click="handleTabChange('collections')"
        >
          <span>藏品</span>
          <span class="favorites__tab-count">{{ collectionsCount }}</span>
        </button>
      </div>
      
      <div class="favorites__content">
        <div v-if="activeTab === 'poems'">
          <div v-if="poemsLoading" class="favorites__loading">
            <div class="skeleton-card"></div>
            <div class="skeleton-card"></div>
            <div class="skeleton-card"></div>
          </div>
          
          <div v-else-if="poemsCount === 0" class="favorites__empty">
            <p>暂无收藏的诗词</p>
            <button class="btn btn-outline" @click="router.push('/poems')">
              去浏览诗词
            </button>
          </div>
          
          <div v-else class="favorites__list">
            <PoemCard
              v-for="poem in await favoritePoems"
              :key="poem.id"
              :poem="poem"
            />
          </div>
        </div>
        
        <div v-if="activeTab === 'collections'">
          <div v-if="collectionsLoading" class="favorites__loading">
            <div class="skeleton-card skeleton-card--image"></div>
            <div class="skeleton-card skeleton-card--image"></div>
            <div class="skeleton-card skeleton-card--image"></div>
          </div>
          
          <div v-else-if="collectionsCount === 0" class="favorites__empty">
            <p>暂无收藏的藏品</p>
            <button class="btn btn-outline" @click="router.push('/collections')">
              去浏览藏品
            </button>
          </div>
          
          <div v-else class="favorites__grid">
            <CollectionCard
              v-for="collection in await favoriteCollections"
              :key="collection.id"
              :collection="collection"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.favorites {
  padding: 120px 0 $spacing-xxl;
  
  &__header {
    text-align: center;
    margin-bottom: $spacing-xl;
  }
  
  &__subtitle {
    font-size: 1rem;
    color: $dark-gray;
    margin-top: $spacing-sm;
  }
  
  &__container {
    max-width: 1200px;
  }
  
  &__tabs {
    display: flex;
    gap: $spacing-sm;
    margin-bottom: $spacing-xl;
    padding: $spacing-xs;
    background: rgba($ink-black, 0.02);
    border-radius: $radius-lg;
  }
  
  &__tab {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: $spacing-xs;
    padding: $spacing-md;
    background: transparent;
    border: none;
    font-family: $font-display;
    font-size: 1rem;
    color: $dark-gray;
    cursor: pointer;
    border-radius: $radius-md;
    transition: all $transition-fast;
    
    &:hover {
      background: rgba($ink-black, 0.05);
      color: $ink-black;
    }
    
    &--active {
      background: $paper-white;
      color: $cyan-blue;
      box-shadow: $shadow-xs;
    }
  }
  
  &__tab-count {
    font-size: 0.75rem;
    padding: $spacing-xs $spacing-sm;
    background: rgba($ink-black, 0.05);
    border-radius: $radius-full;
    
    .favorites__tab--active & {
      background: rgba($cyan-blue, 0.1);
    }
  }
  
  &__content {
    min-height: 400px;
  }
  
  &__loading {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: $spacing-lg;
  }
  
  &__empty {
    text-align: center;
    padding: $spacing-xxl;
    
    p {
      font-size: 1rem;
      color: $dark-gray;
      margin-bottom: $spacing-md;
    }
  }
  
  &__list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: $spacing-lg;
  }
  
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: $spacing-lg;
  }
}

.skeleton-card {
  background: linear-gradient(90deg, $light-gray 25%, $paper-white 50%, $light-gray 75%);
  background-size: 200% 100%;
  animation: skeleton 1.5s infinite;
  border-radius: $radius-lg;
  height: 300px;
  
  &--image {
    height: 380px;
  }
}

@keyframes skeleton {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
