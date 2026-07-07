<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Collection } from '@/types'
import BookmarkIcon from '@/components/common/BookmarkIcon.vue'
import { useFavoritesStore } from '@/stores/favorites'

const props = defineProps<{
  collection: Collection
}>()

const router = useRouter()
const favoritesStore = useFavoritesStore()

function handleClick(): void {
  router.push(`/collections/${props.collection.id}`)
}

function handleFavoriteClick(): void {
  favoritesStore.toggleCollectionFavorite(props.collection.id)
}
</script>

<template>
  <div class="collection-card" @click="handleClick">
    <div class="collection-card__image-wrapper">
      <img
        :src="collection.image"
        :alt="collection.name"
        class="collection-card__image"
      />
      <div class="collection-card__overlay">
        <BookmarkIcon
          :active="favoritesStore.isCollectionFavorite(collection.id)"
          :size="24"
          @click.stop="handleFavoriteClick"
        />
      </div>
    </div>
    
    <div class="collection-card__info">
      <div class="collection-card__header">
        <span class="collection-card__dynasty">{{ collection.dynasty }}</span>
        <span class="collection-card__type">{{ collection.type }}</span>
      </div>
      
      <h3 class="collection-card__title">{{ collection.name }}</h3>
      
      <p class="collection-card__material">{{ collection.material }}</p>
      
      <p class="collection-card__description">
        {{ collection.description }}
      </p>
    </div>
    
    <div class="collection-card__frame"></div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.collection-card {
  background: $paper-white;
  border: 1px solid rgba($ink-black, 0.1);
  border-radius: $radius-lg;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  transition: all $transition-normal;
  
  &:hover {
    box-shadow: $shadow-lg;
    transform: translateY(-4px);
    border-color: rgba($cyan-blue, 0.3);
  }
  
  &__image-wrapper {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;
    
    @media screen and (max-width: $breakpoint-md) {
      height: 160px;
    }
  }
  
  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform $transition-slow;
    
    &:hover {
      transform: scale(1.05);
    }
  }
  
  &__overlay {
    position: absolute;
    top: $spacing-sm;
    right: $spacing-sm;
    opacity: 0;
    transition: opacity $transition-fast;
    
    &:hover {
      opacity: 1;
    }
  }
  
  &:hover &__overlay {
    opacity: 1;
  }
  
  &__info {
    padding: $spacing-md;
  }
  
  &__header {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    margin-bottom: $spacing-sm;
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
    font-size: 1.25rem;
    color: $ink-black;
    margin-bottom: $spacing-xs;
    line-height: 1.4;
  }
  
  &__material {
    font-size: 0.875rem;
    color: $dark-gray;
    margin-bottom: $spacing-sm;
  }
  
  &__description {
    font-size: 0.875rem;
    color: $dark-gray;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  &__frame {
    position: absolute;
    top: 4px;
    left: 4px;
    right: 4px;
    bottom: 4px;
    border: 1px solid rgba($ink-black, 0.05);
    pointer-events: none;
    opacity: 0;
    transition: opacity $transition-fast;
  }
  
  &:hover &__frame {
    opacity: 1;
  }
}
</style>
