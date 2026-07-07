<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  title?: string
  hover?: boolean
  clickable?: boolean
}>(), {
  title: '',
  hover: true,
  clickable: false
})

const classes = computed(() => {
  return [
    'ink-card',
    {
      'ink-card--hover': props.hover,
      'ink-card--clickable': props.clickable
    }
  ]
})
</script>

<template>
  <div :class="classes">
    <div v-if="title" class="ink-card__title">
      {{ title }}
    </div>
    <div class="ink-card__content">
      <slot />
    </div>
    <div class="ink-card__decoration"></div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.ink-card {
  background: $paper-white;
  border: 1px solid rgba($ink-black, 0.1);
  border-radius: $radius-lg;
  padding: $spacing-md;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      transparent 0%,
      rgba($ink-black, 0.02) 50%,
      transparent 100%
    );
    pointer-events: none;
  }
  
  &__title {
    font-family: $font-display;
    font-size: 1.25rem;
    color: $ink-black;
    margin-bottom: $spacing-sm;
    padding-bottom: $spacing-xs;
    border-bottom: 1px solid rgba($ink-black, 0.1);
  }
  
  &__content {
    position: relative;
    z-index: 1;
  }
  
  &__decoration {
    position: absolute;
    top: -20px;
    right: -20px;
    width: 80px;
    height: 80px;
    background: radial-gradient(
      circle,
      rgba($vermillion, 0.05) 0%,
      transparent 70%
    );
    border-radius: 50%;
    pointer-events: none;
  }
  
  &--hover {
    transition: all $transition-normal;
    
    &:hover {
      box-shadow: $shadow-md;
      transform: translateY(-2px);
      border-color: rgba($ink-black, 0.2);
    }
  }
  
  &--clickable {
    cursor: pointer;
  }
}
</style>
