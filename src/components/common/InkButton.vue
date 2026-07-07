<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'outline' | 'text'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}>(), {
  variant: 'primary',
  size: 'md',
  disabled: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const classes = computed(() => {
  return [
    'ink-button',
    `ink-button--${props.variant}`,
    `ink-button--${props.size}`,
    {
      'ink-button--disabled': props.disabled
    }
  ]
})
</script>

<template>
  <button :class="classes" :disabled="disabled" @click="emit('click', $event)">
    <span class="ink-button__content">
      <slot />
    </span>
    <span class="ink-button__ripple"></span>
  </button>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.ink-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: $font-serif;
  font-weight: 500;
  border: none;
  border-radius: $radius-sm;
  cursor: pointer;
  overflow: hidden;
  transition: all $transition-fast;
  
  &__content {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    gap: $spacing-xs;
  }
  
  &__ripple {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: width 0.6s ease, height 0.6s ease;
  }
  
  &:hover &__ripple {
    width: 300px;
    height: 300px;
  }
  
  &--sm {
    padding: $spacing-xs $spacing-sm;
    font-size: 0.875rem;
  }
  
  &--md {
    padding: $spacing-sm $spacing-md;
    font-size: 1rem;
  }
  
  &--lg {
    padding: $spacing-md $spacing-lg;
    font-size: 1.125rem;
  }
  
  &--primary {
    background: $vermillion;
    color: $paper-white;
    
    &:hover:not(:disabled) {
      background: darken($vermillion, 8%);
      transform: translateY(-1px);
      box-shadow: $shadow-sm;
    }
  }
  
  &--secondary {
    background: $cyan-blue;
    color: $paper-white;
    
    &:hover:not(:disabled) {
      background: darken($cyan-blue, 8%);
      transform: translateY(-1px);
      box-shadow: $shadow-sm;
    }
  }
  
  &--outline {
    background: transparent;
    color: $ink-black;
    border: 1px solid $ink-black;
    
    &:hover:not(:disabled) {
      background: $ink-black;
      color: $paper-white;
    }
  }
  
  &--text {
    background: transparent;
    color: $ink-black;
    
    &:hover:not(:disabled) {
      color: $vermillion;
      background: rgba($vermillion, 0.05);
    }
  }
  
  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }
}
</style>
