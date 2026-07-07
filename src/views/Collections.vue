<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Search } from 'lucide-vue-next'
import { getCollections, getCollectionTypes, searchCollections } from '@/api/collections'
import type { Collection, CollectionType } from '@/types'
import CollectionCard from '@/components/specific/CollectionCard.vue'

const collections = ref<Collection[]>([])
const types = ref<CollectionType[]>([])
const selectedType = ref('all')
const searchKeyword = ref('')
const loading = ref(true)

const filteredCollections = computed(() => {
  let result = collections.value
  
  if (selectedType.value !== 'all') {
    result = result.filter(item => item.type === selectedType.value)
  }
  
  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(
      item =>
        item.name.toLowerCase().includes(keyword) ||
        item.dynasty.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword)
    )
  }
  
  return result
})

onMounted(async () => {
  loading.value = true
  const [collectionsData, typesData] = await Promise.all([
    getCollections(),
    getCollectionTypes()
  ])
  collections.value = collectionsData
  types.value = typesData
  loading.value = false
})

async function handleSearch(): Promise<void> {
  loading.value = true
  if (searchKeyword.value.trim()) {
    collections.value = await searchCollections(searchKeyword.value)
  } else {
    collections.value = await getCollections(selectedType.value)
  }
  loading.value = false
}

function handleTypeChange(type: string): void {
  selectedType.value = type
}
</script>

<template>
  <div class="collections">
    <div class="collections__header">
      <h1 class="page-title">古物展馆</h1>
      <p class="collections__subtitle">展示珍贵文物藏品，领略古代工艺之美</p>
    </div>
    
    <div class="collections__container container">
      <div class="collections__sidebar">
        <div class="collections__search">
          <div class="collections__search-input-wrapper">
            <Search :size="18" class="collections__search-icon" />
            <input
              type="text"
              v-model="searchKeyword"
              placeholder="搜索藏品、朝代..."
              class="collections__search-input"
              @keyup.enter="handleSearch"
            />
          </div>
          <button class="btn btn-primary collections__search-btn" @click="handleSearch">
            搜索
          </button>
        </div>
        
        <div class="collections__types">
          <h3 class="collections__types-title">藏品类型</h3>
          <ul class="collections__types-list">
            <li v-for="type in types" :key="type.id">
              <button
                :class="[
                  'collections__type-item',
                  { 'collections__type-item--active': selectedType === type.id }
                ]"
                @click="handleTypeChange(type.id)"
              >
                {{ type.name }}
              </button>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="collections__content">
        <div class="collections__results">
          <p class="collections__results-count">
            共找到 <span>{{ filteredCollections.length }}</span> 件藏品
          </p>
        </div>
        
        <div v-if="!loading" class="collections__grid">
          <CollectionCard
            v-for="collection in filteredCollections"
            :key="collection.id"
            :collection="collection"
          />
        </div>
        
        <div v-if="loading" class="collections__loading">
          <div class="skeleton-card skeleton-card--image"></div>
          <div class="skeleton-card skeleton-card--image"></div>
          <div class="skeleton-card skeleton-card--image"></div>
        </div>
        
        <div v-if="!loading && filteredCollections.length === 0" class="collections__empty">
          <p>未找到相关藏品</p>
          <button class="btn btn-outline" @click="searchKeyword = ''; handleSearch()">
            重置搜索
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.collections {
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
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: $spacing-xl;
    
    @media screen and (max-width: $breakpoint-lg) {
      grid-template-columns: 1fr;
    }
  }
  
  &__sidebar {
    position: sticky;
    top: 100px;
    height: fit-content;
  }
  
  &__search {
    background: $paper-white;
    border: 1px solid rgba($ink-black, 0.1);
    border-radius: $radius-lg;
    padding: $spacing-md;
    margin-bottom: $spacing-lg;
  }
  
  &__search-input-wrapper {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    margin-bottom: $spacing-sm;
  }
  
  &__search-icon {
    color: $dark-gray;
  }
  
  &__search-input {
    flex: 1;
    padding: $spacing-xs $spacing-sm;
    border: 1px solid rgba($ink-black, 0.1);
    border-radius: $radius-sm;
    font-family: $font-serif;
    font-size: 0.875rem;
    background: transparent;
    outline: none;
    
    &:focus {
      border-color: $cyan-blue;
    }
    
    &::placeholder {
      color: $dark-gray;
      opacity: 0.6;
    }
  }
  
  &__search-btn {
    width: 100%;
  }
  
  &__types {
    background: $paper-white;
    border: 1px solid rgba($ink-black, 0.1);
    border-radius: $radius-lg;
    padding: $spacing-md;
  }
  
  &__types-title {
    font-family: $font-display;
    font-size: 1rem;
    color: $ink-black;
    margin-bottom: $spacing-md;
    padding-bottom: $spacing-xs;
    border-bottom: 1px solid rgba($ink-black, 0.05);
  }
  
  &__types-list {
    list-style: none;
    padding: 0;
    margin: 0;
    max-height: 300px;
    overflow-y: auto;
  }
  
  &__type-item {
    display: block;
    width: 100%;
    padding: $spacing-sm;
    background: transparent;
    border: none;
    font-family: $font-serif;
    font-size: 0.875rem;
    color: $ink-black;
    text-align: left;
    cursor: pointer;
    border-radius: $radius-sm;
    transition: all $transition-fast;
    
    &:hover {
      background: rgba($ink-black, 0.05);
    }
    
    &--active {
      background: rgba($cyan-blue, 0.1);
      color: $cyan-blue;
    }
  }
  
  &__content {
    min-height: 400px;
  }
  
  &__results {
    margin-bottom: $spacing-lg;
  }
  
  &__results-count {
    font-size: 0.875rem;
    color: $dark-gray;
    
    span {
      color: $cyan-blue;
      font-weight: 500;
    }
  }
  
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: $spacing-lg;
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
