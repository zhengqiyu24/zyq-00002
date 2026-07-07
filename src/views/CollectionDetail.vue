<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Share2 } from 'lucide-vue-next'
import { getCollectionById } from '@/api/collections'
import type { Collection } from '@/types'
import BookmarkIcon from '@/components/common/BookmarkIcon.vue'
import { useFavoritesStore } from '@/stores/favorites'

const route = useRoute()
const router = useRouter()
const favoritesStore = useFavoritesStore()

const collection = ref<Collection | null>(null)
const loading = ref(true)

const collectionId = route.params.id as string

onMounted(async () => {
  loading.value = true
  const data = await getCollectionById(collectionId)
  collection.value = data || null
  loading.value = false
})

function goBack(): void {
  router.back()
}

function handleFavorite(): void {
  if (collection.value) {
    favoritesStore.toggleCollectionFavorite(collection.value.id)
  }
}

async function handleShare(): Promise<void> {
  if (navigator.share) {
    await navigator.share({
      title: collection.value?.name || '',
      text: collection.value?.description || '',
      url: window.location.href
    })
  } else {
    await navigator.clipboard.writeText(window.location.href)
    alert('链接已复制到剪贴板')
  }
}
</script>

<template>
  <div class="collection-detail">
    <div v-if="loading" class="collection-detail__loading">
      <div class="skeleton-detail"></div>
    </div>
    
    <div v-else-if="collection" class="collection-detail__content">
      <div class="collection-detail__header">
        <button class="collection-detail__back" @click="goBack">
          <ArrowLeft :size="20" />
          返回
        </button>
        
        <div class="collection-detail__actions">
          <button class="collection-detail__action-btn" @click="handleShare">
            <Share2 :size="18" />
            分享
          </button>
          <BookmarkIcon
            :active="favoritesStore.isCollectionFavorite(collection.id)"
            :size="22"
            @click="handleFavorite"
          />
        </div>
      </div>
      
      <div class="collection-detail__main container">
        <div class="collection-detail__image-wrapper">
          <img
            :src="collection.image"
            :alt="collection.name"
            class="collection-detail__image"
          />
        </div>
        
        <div class="collection-detail__info">
          <div class="collection-detail__tags">
            <span class="collection-detail__dynasty">{{ collection.dynasty }}</span>
            <span class="collection-detail__type">{{ collection.type }}</span>
          </div>
          
          <h1 class="collection-detail__title">{{ collection.name }}</h1>
          
          <div class="collection-detail__material">
            <span class="collection-detail__material-label">材质：</span>
            <span class="collection-detail__material-value">{{ collection.material }}</span>
          </div>
          
          <div class="collection-detail__description">
            <h3 class="collection-detail__description-title">【简介】</h3>
            <p class="collection-detail__description-text">{{ collection.description }}</p>
          </div>
        </div>
        
        <div class="collection-detail__divider"></div>
        
        <div class="collection-detail__related">
          <h3 class="collection-detail__related-title">相关藏品</h3>
          <div class="collection-detail__related-list">
            <div class="collection-detail__related-item">
              <span class="collection-detail__related-name">青花瓷瓶</span>
              <span class="collection-detail__related-dynasty">明代</span>
            </div>
            <div class="collection-detail__related-item">
              <span class="collection-detail__related-name">玉如意</span>
              <span class="collection-detail__related-dynasty">清代</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="collection-detail__not-found">
      <p>未找到该藏品</p>
      <button class="btn btn-primary" @click="router.push('/collections')">
        返回藏品列表
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.collection-detail {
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
      color: $cyan-blue;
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
      color: $cyan-blue;
    }
  }
  
  &__content {
    max-width: 900px;
    margin: 0 auto;
  }
  
  &__main {
    padding: $spacing-xl;
    background: $paper-white;
    border: 1px solid rgba($ink-black, 0.1);
    border-radius: $radius-lg;
    box-shadow: $shadow-sm;
  }
  
  &__image-wrapper {
    width: 100%;
    max-height: 500px;
    overflow: hidden;
    border-radius: $radius-lg;
    margin-bottom: $spacing-xl;
    
    @media screen and (max-width: $breakpoint-md) {
      max-height: 350px;
    }
  }
  
  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform $transition-slow;
    
    &:hover {
      transform: scale(1.02);
    }
  }
  
  &__info {
    margin-bottom: $spacing-xl;
  }
  
  &__tags {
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
  
  &__type {
    font-size: 0.75rem;
    color: $ochre;
    padding: $spacing-xs $spacing-sm;
    background: rgba($ochre, 0.1);
    border-radius: $radius-sm;
  }
  
  &__title {
    font-family: $font-display;
    font-size: 2.5rem;
    color: $ink-black;
    margin-bottom: $spacing-md;
    line-height: 1.4;
    
    @media screen and (max-width: $breakpoint-md) {
      font-size: 1.8rem;
    }
  }
  
  &__material {
    margin-bottom: $spacing-xl;
    padding: $spacing-md;
    background: rgba($ink-black, 0.02);
    border-radius: $radius-md;
  }
  
  &__material-label {
    font-size: 0.875rem;
    color: $dark-gray;
  }
  
  &__material-value {
    font-size: 0.875rem;
    color: $ink-black;
    font-weight: 500;
  }
  
  &__description {
    margin-bottom: $spacing-xl;
  }
  
  &__description-title {
    font-family: $font-display;
    font-size: 1.125rem;
    color: $ink-black;
    margin-bottom: $spacing-md;
  }
  
  &__description-text {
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
      background: rgba($cyan-blue, 0.05);
    }
  }
  
  &__related-name {
    display: block;
    font-size: 0.875rem;
    color: $ink-black;
    margin-bottom: $spacing-xs;
  }
  
  &__related-dynasty {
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
  height: 700px;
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
