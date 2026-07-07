<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = withDefaults(defineProps<{
  items: unknown[]
  itemKey: string
  autoPlay?: boolean
  interval?: number
}>(), {
  autoPlay: true,
  interval: 5000
})

const emit = defineEmits<{
  select: [item: unknown]
}>()

const currentIndex = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const isFirst = computed(() => currentIndex.value === 0)
const isLast = computed(() => currentIndex.value === props.items.length - 1)

function goTo(index: number): void {
  if (index >= 0 && index < props.items.length) {
    currentIndex.value = index
    emit('select', props.items[index])
  }
}

function next(): void {
  goTo(currentIndex.value + 1)
}

function prev(): void {
  goTo(currentIndex.value - 1)
}

function startAutoPlay(): void {
  if (props.autoPlay && props.items.length > 1) {
    timer = setInterval(next, props.interval)
  }
}

function stopAutoPlay(): void {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

onMounted(() => {
  startAutoPlay()
})

onUnmounted(() => {
  stopAutoPlay()
})
</script>

<template>
  <div class="carousel" @mouseenter="stopAutoPlay" @mouseleave="startAutoPlay">
    <div class="carousel__track">
      <div
        class="carousel__slides"
        :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
      >
        <div
          v-for="(item, index) in items"
          :key="item[itemKey]"
          class="carousel__slide"
          :class="{ 'carousel__slide--active': index === currentIndex }"
        >
          <slot :item="item" :index="index" />
        </div>
      </div>
    </div>
    
    <button
      class="carousel__prev"
      @click="prev"
      :disabled="isFirst"
    >
      <ChevronLeft :size="24" />
    </button>
    
    <button
      class="carousel__next"
      @click="next"
      :disabled="isLast"
    >
      <ChevronRight :size="24" />
    </button>
    
    <div class="carousel__indicators">
      <button
        v-for="(_, index) in items"
        :key="index"
        class="carousel__indicator"
        :class="{ 'carousel__indicator--active': index === currentIndex }"
        @click="goTo(index)"
      >
        <span class="carousel__indicator-dot"></span>
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.carousel {
  position: relative;
  overflow: hidden;
  border-radius: $radius-lg;
  
  &__track {
    position: relative;
    overflow: hidden;
  }
  
  &__slides {
    display: flex;
    transition: transform $transition-slow;
  }
  
  &__slide {
    flex: 0 0 100%;
    opacity: 0.6;
    transition: opacity $transition-normal;
    
    &--active {
      opacity: 1;
    }
  }
  
  &__prev,
  &__next {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba($paper-white, 0.9);
    border: 1px solid rgba($ink-black, 0.1);
    border-radius: 50%;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all $transition-fast;
    z-index: 10;
    
    &:hover:not(:disabled) {
      background: $paper-white;
      box-shadow: $shadow-md;
      transform: translateY(-50%) scale(1.1);
    }
    
    &:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }
  }
  
  &__prev {
    left: $spacing-sm;
  }
  
  &__next {
    right: $spacing-sm;
  }
  
  &__indicators {
    position: absolute;
    bottom: $spacing-md;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: $spacing-sm;
    z-index: 10;
  }
  
  &__indicator {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: $spacing-xs;
    
    &--active &__dot {
      background: $vermillion;
      transform: scale(1.2);
    }
  }
  
  &__indicator-dot {
    display: block;
    width: 8px;
    height: 8px;
    background: rgba($paper-white, 0.6);
    border-radius: 50%;
    transition: all $transition-fast;
  }
}
</style>
