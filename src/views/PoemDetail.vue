<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Share2 } from 'lucide-vue-next'
import { getPoemById } from '@/api/poems'
import type { Poem } from '@/types'
import BookmarkIcon from '@/components/common/BookmarkIcon.vue'
import { useFavoritesStore } from '@/stores/favorites'

const route = useRoute()
const router = useRouter()
const favoritesStore = useFavoritesStore()

const poem = ref<Poem | null>(null)
const loading = ref(true)

const poemId = route.params.id as string

onMounted(async () => {
  loading.value = true
  const data = await getPoemById(poemId)
  poem.value = data || null
  loading.value = false
})

function goBack(): void {
  router.back()
}

function handleFavorite(): void {
  if (poem.value) {
    favoritesStore.togglePoemFavorite(poem.value.id)
  }
}

async function handleShare(): Promise<void> {
  if (navigator.share) {
    await navigator.share({
      title: poem.value?.title || '',
      text: poem.value?.content.join('\n') || '',
      url: window.location.href
    })
  } else {
    await navigator.clipboard.writeText(window.location.href)
    alert('链接已复制到剪贴板')
  }
}
</script>

<template>
  <div class="poem-detail">
    <div v-if="loading" class="poem-detail__loading">
      <div class="skeleton-detail"></div>
    </div>
    
    <div v-else-if="poem" class="poem-detail__content">
      <div class="poem-detail__header">
        <button class="poem-detail__back" @click="goBack">
          <ArrowLeft :size="20" />
          返回
        </button>
        
        <div class="poem-detail__actions">
          <button class="poem-detail__action-btn" @click="handleShare">
            <Share2 :size="18" />
            分享
          </button>
          <BookmarkIcon
            :active="favoritesStore.isPoemFavorite(poem.id)"
            :size="22"
            @click="handleFavorite"
          />
        </div>
      </div>
      
      <div class="poem-detail__main container">
        <div class="poem-detail__info">
          <span class="poem-detail__dynasty">{{ poem.dynasty }}</span>
          <span class="poem-detail__category">{{ poem.category }}</span>
        </div>
        
        <h1 class="poem-detail__title">{{ poem.title }}</h1>
        
        <p class="poem-detail__author">{{ poem.author }}</p>
        
        <div class="poem-detail__poem">
          <p
            v-for="(line, index) in poem.content"
            :key="index"
            class="poem-detail__line"
          >
            {{ line }}
          </p>
        </div>
        
        <div class="poem-detail__annotation">
          <h3 class="poem-detail__annotation-title">【注释】</h3>
          <p class="poem-detail__annotation-text">{{ poem.annotation }}</p>
        </div>
        
        <div class="poem-detail__divider"></div>
        
        <div class="poem-detail__related">
          <h3 class="poem-detail__related-title">相关诗词</h3>
          <div class="poem-detail__related-list">
            <div class="poem-detail__related-item">
              <span class="poem-detail__related-title-text">登鹳雀楼</span>
              <span class="poem-detail__related-author">王之涣</span>
            </div>
            <div class="poem-detail__related-item">
              <span class="poem-detail__related-title-text">望庐山瀑布</span>
              <span class="poem-detail__related-author">李白</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="poem-detail__not-found">
      <p>未找到该诗词</p>
      <button class="btn btn-primary" @click="router.push('/poems')">
        返回诗词列表
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.poem-detail {
  padding: 120px 0 $spacing-xxl;
  
  &__loading {
    padding: $spacing-xl;
  }
  
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 $spacing-md;
    margin-bottom: $spacing-xl;
    
    @media screen and (max-width: $breakpoint-md) {
      padding: 0 $spacing-sm;
    }
  }
  
  &__back {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    background: transparent;
    border: none;
    font-family: $font-serif;
    font-size: 0.875rem;
    color: $ink-black;
    cursor: pointer;
    transition: all $transition-fast;
    
    &:hover {
      color: $vermillion;
      gap: $spacing-sm;
    }
  }
  
  &__actions {
    display: flex;
    align-items: center;
    gap: $spacing-md;
  }
  
  &__action-btn {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    background: transparent;
    border: none;
    font-family: $font-serif;
    font-size: 0.875rem;
    color: $ink-black;
    cursor: pointer;
    transition: all $transition-fast;
    
    &:hover {
      color: $vermillion;
    }
  }
  
  &__content {
    max-width: 800px;
    margin: 0 auto;
  }
  
  &__main {
    padding: $spacing-xl;
    background: $paper-white;
    border: 1px solid rgba($ink-black, 0.1);
    border-radius: $radius-lg;
    box-shadow: $shadow-sm;
  }
  
  &__info {
    display: flex;
    gap: $spacing-sm;
    margin-bottom: $spacing-lg;
  }
  
  &__dynasty {
    font-size: 0.75rem;
    color: $cyan-blue;
    padding: $spacing-xs $spacing-sm;
    background: rgba($cyan-blue, 0.1);
    border-radius: $radius-sm;
  }
  
  &__category {
    font-size: 0.75rem;
    color: $ochre;
    padding: $spacing-xs $spacing-sm;
    background: rgba($ochre, 0.1);
    border-radius: $radius-sm;
  }
  
  &__title {
    font-family: $font-display;
    font-size: 3rem;
    color: $ink-black;
    text-align: center;
    margin-bottom: $spacing-sm;
    line-height: 1.4;
    
    @media screen and (max-width: $breakpoint-md) {
      font-size: 2rem;
    }
  }
  
  &__author {
    font-size: 1rem;
    color: $dark-gray;
    text-align: center;
    margin-bottom: $spacing-xl;
  }
  
  &__poem {
    background: rgba($ink-black, 0.02);
    border-radius: $radius-lg;
    padding: $spacing-xl;
    margin-bottom: $spacing-xl;
  }
  
  &__line {
    font-size: 1.5rem;
    line-height: 2.5;
    color: $ink-black;
    text-align: center;
    font-family: $font-serif;
    
    @media screen and (max-width: $breakpoint-md) {
      font-size: 1.25rem;
    }
  }
  
  &__annotation {
    margin-bottom: $spacing-xl;
  }
  
  &__annotation-title {
    font-family: $font-display;
    font-size: 1.125rem;
    color: $ink-black;
    margin-bottom: $spacing-md;
  }
  
  &__annotation-text {
    font-size: 1rem;
    color: $dark-gray;
    line-height: 2;
    text-indent: 2em;
  }
  
  &__divider {
    height: 1px;
    background: rgba($ink-black, 0.1);
    margin-bottom: $spacing-xl;
  }
  
  &__related {
    margin-bottom: $spacing-lg;
  }
  
  &__related-title {
    font-family: $font-display;
    font-size: 1rem;
    color: $ink-black;
    margin-bottom: $spacing-md;
    padding-bottom: $spacing-xs;
    border-bottom: 1px solid rgba($ink-black, 0.05);
  }
  
  &__related-list {
    display: flex;
    gap: $spacing-md;
    flex-wrap: wrap;
  }
  
  &__related-item {
    padding: $spacing-sm $spacing-md;
    background: rgba($ink-black, 0.02);
    border-radius: $radius-md;
    cursor: pointer;
    transition: all $transition-fast;
    
    &:hover {
      background: rgba($vermillion, 0.05);
    }
  }
  
  &__related-title-text {
    display: block;
    font-size: 0.875rem;
    color: $ink-black;
    margin-bottom: $spacing-xs;
  }
  
  &__related-author {
    font-size: 0.75rem;
    color: $dark-gray;
  }
  
  &__not-found {
    text-align: center;
    padding: $spacing-xxl;
    
    p {
      font-size: 1rem;
      color: $dark-gray;
      margin-bottom: $spacing-md;
    }
  }
}

.skeleton-detail {
  background: linear-gradient(90deg, $light-gray 25%, $paper-white 50%, $light-gray 75%);
  background-size: 200% 100%;
  animation: skeleton 1.5s infinite;
  border-radius: $radius-lg;
  height: 600px;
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
