<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Poem } from '@/types'
import BookmarkIcon from '@/components/common/BookmarkIcon.vue'
import { useFavoritesStore } from '@/stores/favorites'

const props = defineProps<{
  poem: Poem
}>()

const router = useRouter()
const favoritesStore = useFavoritesStore()

function handleClick(): void {
  router.push(`/poems/${props.poem.id}`)
}

function handleFavoriteClick(): void {
  favoritesStore.togglePoemFavorite(props.poem.id)
}
</script>

<template>
  <div class="poem-card" @click="handleClick">
    <div class="poem-card__header">
      <span class="poem-card__dynasty">{{ poem.dynasty }}</span>
      <BookmarkIcon
        :active="favoritesStore.isPoemFavorite(poem.id)"
        :size="18"
        @click.stop="handleFavoriteClick"
      />
    </div>
    
    <h3 class="poem-card__title">{{ poem.title }}</h3>
    
    <p class="poem-card__author">{{ poem.author }}</p>
    
    <div class="poem-card__content">
      <p
        v-for="(line, index) in poem.content.slice(0, 4)"
        :key="index"
        class="poem-card__line"
      >
        {{ line }}
      </p>
      <p v-if="poem.content.length > 4" class="poem-card__more">...</p>
    </div>
    
    <div class="poem-card__footer">
      <span class="poem-card__category">{{ poem.category }}</span>
      <span class="poem-card__arrow">阅读全文 →</span>
    </div>
    
    <div class="poem-card__decoration"></div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.poem-card {
  background: $paper-white;
  border: 1px solid rgba($ink-black, 0.1);
  border-radius: $radius-lg;
  padding: $spacing-md;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all $transition-normal;
  
  &:hover {
    box-shadow: $shadow-md;
    transform: translateY(-4px);
    border-color: rgba($vermillion, 0.3);
  }
  
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: $spacing-sm;
  }
  
  &__dynasty {
    font-size: 0.75rem;
    color: $cyan-blue;
    padding: $spacing-xs $spacing-sm;
    background: rgba($cyan-blue, 0.1);
    border-radius: $radius-sm;
  }
  
  &__title {
    font-family: $font-display;
    font-size: 1.5rem;
    color: $ink-black;
    margin-bottom: $spacing-xs;
    line-height: 1.4;
  }
  
  &__author {
    font-size: 0.875rem;
    color: $dark-gray;
    margin-bottom: $spacing-md;
  }
  
  &__content {
    margin-bottom: $spacing-md;
  }
  
  &__line {
    font-size: 1rem;
    color: $ink-black;
    line-height: 2;
    text-align: center;
    font-family: $font-serif;
  }
  
  &__more {
    text-align: center;
    color: $dark-gray;
    font-size: 0.875rem;
  }
  
  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: $spacing-sm;
    border-top: 1px solid rgba($ink-black, 0.05);
  }
  
  &__category {
    font-size: 0.75rem;
    color: $dark-gray;
  }
  
  &__arrow {
    font-size: 0.75rem;
    color: $vermillion;
    transition: all $transition-fast;
    
    &:hover {
      transform: translateX(5px);
    }
  }
  
  &__decoration {
    position: absolute;
    bottom: -30px;
    left: -30px;
    width: 100px;
    height: 100px;
    background: radial-gradient(
      circle,
      rgba($vermillion, 0.03) 0%,
      transparent 70%
    );
    border-radius: 50%;
    pointer-events: none;
  }
}
</style>
