<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  active?: boolean
  size?: number
}>(), {
  active: false,
  size: 20
})

const emit = defineEmits<{
  click: []
}>()

const classes = computed(() => {
  return [
    'bookmark-icon',
    {
      'bookmark-icon--active': props.active
    }
  ]
})

function handleClick(): void {
  emit('click')
}
</script>

<template>
  <button :class="classes" @click="handleClick" aria-label="收藏">
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path
        v-if="active"
        d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
        fill="currentColor"
      />
      <path
        v-else
        d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
      />
    </svg>
    <span class="bookmark-icon__glow"></span>
  </button>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.bookmark-icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
  color: $dark-gray;
  transition: all $transition-fast;
  
  &:hover {
    transform: scale(1.1);
    color: $vermillion;
  }
  
  &--active {
    color: $vermillion;
    
    &:hover {
      transform: scale(1.15);
    }
    
    &__glow {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 100%;
      height: 100%;
      background: $vermillion;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      opacity: 0.2;
      animation: bookmarkGlow 0.6s ease-out;
    }
  }
}

@keyframes bookmarkGlow {
  0% {
    width: 0;
    height: 0;
    opacity: 0.5;
  }
  100% {
    width: 200%;
    height: 200%;
    opacity: 0;
  }
}
</style>
