<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { Search } from 'lucide-vue-next'
import { getPoems, getPoemCategories, searchPoems } from '@/api/poems'
import type { Poem, PoemCategory } from '@/types'
import PoemCard from '@/components/specific/PoemCard.vue'

const poems = ref<Poem[]>([])
const categories = ref<PoemCategory[]>([])
const selectedCategory = ref('all')
const searchKeyword = ref('')
const loading = ref(true)

const filteredPoems = computed(() => {
  let result = poems.value
  
  if (selectedCategory.value !== 'all') {
    result = result.filter(poem => poem.category === selectedCategory.value)
  }
  
  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(
      poem =>
        poem.title.toLowerCase().includes(keyword) ||
        poem.author.toLowerCase().includes(keyword) ||
        poem.content.some(line => line.toLowerCase().includes(keyword))
    )
  }
  
  return result
})

onMounted(async () => {
  loading.value = true
  const [poemsData, categoriesData] = await Promise.all([
    getPoems(),
    getPoemCategories()
  ])
  poems.value = poemsData
  categories.value = categoriesData
  loading.value = false
})

async function handleSearch(): Promise<void> {
  loading.value = true
  if (searchKeyword.value.trim()) {
    poems.value = await searchPoems(searchKeyword.value)
  } else {
    poems.value = await getPoems(selectedCategory.value)
  }
  loading.value = false
}

function handleCategoryChange(category: string): void {
  selectedCategory.value = category
}
</script>

<template>
  <div class="poems">
    <div class="poems__header">
      <h1 class="page-title">诗词典籍</h1>
      <p class="poems__subtitle">收录历代名家诗词，感受千年文学魅力</p>
    </div>
    
    <div class="poems__container container">
      <div class="poems__sidebar">
        <div class="poems__search">
          <div class="poems__search-input-wrapper">
            <Search :size="18" class="poems__search-icon" />
            <input
              type="text"
              v-model="searchKeyword"
              placeholder="搜索诗词、作者..."
              class="poems__search-input"
              @keyup.enter="handleSearch"
            />
          </div>
          <button class="btn btn-primary poems__search-btn" @click="handleSearch">
            搜索
          </button>
        </div>
        
        <div class="poems__categories">
          <h3 class="poems__categories-title">分类</h3>
          <ul class="poems__categories-list">
            <li v-for="category in categories" :key="category.id">
              <button
                :class="[
                  'poems__category-item',
                  { 'poems__category-item--active': selectedCategory === category.id }
                ]"
                @click="handleCategoryChange(category.id)"
              >
                {{ category.name }}
              </button>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="poems__content">
        <div class="poems__results">
          <p class="poems__results-count">
            共找到 <span>{{ filteredPoems.length }}</span> 首诗词
          </p>
        </div>
        
        <div v-if="!loading" class="poems__grid">
          <PoemCard
            v-for="poem in filteredPoems"
            :key="poem.id"
            :poem="poem"
          />
        </div>
        
        <div v-if="loading" class="poems__loading">
          <div class="skeleton-card"></div>
          <div class="skeleton-card"></div>
          <div class="skeleton-card"></div>
        </div>
        
        <div v-if="!loading && filteredPoems.length === 0" class="poems__empty">
          <p>未找到相关诗词</p>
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

.poems {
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
      border-color: $vermillion;
    }
    
    &::placeholder {
      color: $dark-gray;
      opacity: 0.6;
    }
  }
  
  &__search-btn {
    width: 100%;
  }
  
  &__categories {
    background: $paper-white;
    border: 1px solid rgba($ink-black, 0.1);
    border-radius: $radius-lg;
    padding: $spacing-md;
  }
  
  &__categories-title {
    font-family: $font-display;
    font-size: 1rem;
    color: $ink-black;
    margin-bottom: $spacing-md;
    padding-bottom: $spacing-xs;
    border-bottom: 1px solid rgba($ink-black, 0.05);
  }
  
  &__categories-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  &__category-item {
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
      background: rgba($vermillion, 0.1);
      color: $vermillion;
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
      color: $vermillion;
      font-weight: 500;
    }
  }
  
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: $spacing-lg;
  }
  
  &__loading {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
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
