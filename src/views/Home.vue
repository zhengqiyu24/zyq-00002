<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { BookOpen, Landmark, ArrowRight } from 'lucide-vue-next'
import { getPoems, getCollections } from '@/api/poems'
import type { Poem, Collection } from '@/types'
import PoemCard from '@/components/specific/PoemCard.vue'
import CollectionCard from '@/components/specific/CollectionCard.vue'
import Carousel from '@/components/specific/Carousel.vue'

const router = useRouter()
const featuredPoems = ref<Poem[]>([])
const featuredCollections = ref<Collection[]>([])
const loading = ref(true)

onMounted(async () => {
  loading.value = true
  const [poems, collections] = await Promise.all([
    getPoems(),
    getCollections()
  ])
  featuredPoems.value = poems.slice(0, 6)
  featuredCollections.value = collections.slice(0, 6)
  loading.value = false
})

function navigateToPoems(): void {
  router.push('/poems')
}

function navigateToCollections(): void {
  router.push('/collections')
}
</script>

<template>
  <div class="home">
    <section class="home__hero">
      <div class="home__hero-bg"></div>
      <div class="home__hero-content container">
        <h1 class="home__hero-title">墨韵</h1>
        <p class="home__hero-subtitle">古风文创</p>
        <p class="home__hero-description">传承千年文化，品味古韵之美</p>
        <div class="home__hero-buttons">
          <button class="btn btn-primary" @click="navigateToPoems">
            <BookOpen :size="18" />
            诗词典籍
          </button>
          <button class="btn btn-outline" @click="navigateToCollections">
            <Landmark :size="18" />
            古物展馆
          </button>
        </div>
      </div>
      <div class="home__hero-decoration"></div>
    </section>
    
    <section class="home__section container">
      <div class="home__section-header">
        <h2 class="section-title">诗词推荐</h2>
        <button class="home__section-link" @click="navigateToPoems">
          查看全部 <ArrowRight :size="16" />
        </button>
      </div>
      
      <div v-if="!loading" class="home__poems-grid">
        <PoemCard
          v-for="poem in featuredPoems.slice(0, 3)"
          :key="poem.id"
          :poem="poem"
        />
      </div>
      
      <div v-if="loading" class="home__loading">
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
      </div>
    </section>
    
    <section class="home__section home__section--collections container">
      <div class="home__section-header">
        <h2 class="section-title">藏品精选</h2>
        <button class="home__section-link" @click="navigateToCollections">
          查看全部 <ArrowRight :size="16" />
        </button>
      </div>
      
      <div v-if="!loading" class="home__collections-grid">
        <CollectionCard
          v-for="collection in featuredCollections.slice(0, 3)"
          :key="collection.id"
          :collection="collection"
        />
      </div>
      
      <div v-if="loading" class="home__loading">
        <div class="skeleton-card skeleton-card--image"></div>
        <div class="skeleton-card skeleton-card--image"></div>
        <div class="skeleton-card skeleton-card--image"></div>
      </div>
    </section>
    
    <section class="home__section container">
      <h2 class="section-title">每日诗词</h2>
      
      <div v-if="!loading && featuredPoems.length > 0" class="home__daily-poem">
        <Carousel :items="featuredPoems.slice(0, 4)" item-key="id">
          <template #default="{ item }">
            <div class="home__daily-poem-slide">
              <div class="home__daily-poem-content">
                <span class="home__daily-poem-dynasty">{{ item.dynasty }}</span>
                <h3 class="home__daily-poem-title">{{ item.title }}</h3>
                <p class="home__daily-poem-author">{{ item.author }}</p>
                <div class="home__daily-poem-text">
                  <p v-for="(line, index) in item.content" :key="index">
                    {{ line }}
                  </p>
                </div>
              </div>
            </div>
          </template>
        </Carousel>
      </div>
    </section>
    
    <section class="home__features container">
      <div class="home__feature-card">
        <div class="home__feature-icon">
          <BookOpen :size="32" />
        </div>
        <h3 class="home__feature-title">诗词典籍</h3>
        <p class="home__feature-description">
          收录历代名家诗词，感受千年文学魅力
        </p>
      </div>
      
      <div class="home__feature-card">
        <div class="home__feature-icon">
          <Landmark :size="32" />
        </div>
        <h3 class="home__feature-title">古物展馆</h3>
        <p class="home__feature-description">
          展示珍贵文物藏品，领略古代工艺之美
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.home {
  padding-top: 70px;
  
  &__hero {
    position: relative;
    min-height: 600px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    
    @media screen and (max-width: $breakpoint-md) {
      min-height: 450px;
    }
  }
  
  &__hero-bg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      $paper-white 0%,
      lighten($paper-white, 2%) 50%,
      $light-gray 100%
    );
    
    &::before {
      content: '';
      position: absolute;
      top: 10%;
      right: 10%;
      width: 400px;
      height: 400px;
      background: radial-gradient(
        circle,
        rgba($vermillion, 0.05) 0%,
        transparent 70%
      );
      animation: float 10s ease-in-out infinite;
    }
    
    &::after {
      content: '';
      position: absolute;
      bottom: 10%;
      left: 10%;
      width: 300px;
      height: 300px;
      background: radial-gradient(
        circle,
        rgba($cyan-blue, 0.05) 0%,
        transparent 70%
      );
      animation: float 8s ease-in-out infinite reverse;
    }
  }
  
  &__hero-content {
    position: relative;
    z-index: 1;
    text-align: center;
  }
  
  &__hero-title {
    font-family: $font-display;
    font-size: 5rem;
    color: $ink-black;
    margin-bottom: $spacing-xs;
    animation: fadeInUp 1s ease-out;
    
    @media screen and (max-width: $breakpoint-md) {
      font-size: 3rem;
    }
  }
  
  &__hero-subtitle {
    font-size: 1.5rem;
    color: $dark-gray;
    letter-spacing: 8px;
    margin-bottom: $spacing-lg;
    animation: fadeInUp 1s ease-out 0.2s both;
    
    @media screen and (max-width: $breakpoint-md) {
      font-size: 1.2rem;
      letter-spacing: 4px;
    }
  }
  
  &__hero-description {
    font-size: 1.125rem;
    color: $dark-gray;
    margin-bottom: $spacing-xl;
    animation: fadeInUp 1s ease-out 0.4s both;
  }
  
  &__hero-buttons {
    display: flex;
    gap: $spacing-md;
    justify-content: center;
    animation: fadeInUp 1s ease-out 0.6s both;
    
    @media screen and (max-width: $breakpoint-sm) {
      flex-direction: column;
      align-items: center;
    }
  }
  
  &__hero-decoration {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 100px;
    background: linear-gradient(to top, $paper-white, transparent);
  }
  
  &__section {
    padding: $spacing-xxl 0;
    
    &--collections {
      background: rgba($ink-black, 0.02);
    }
  }
  
  &__section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: $spacing-lg;
  }
  
  &__section-link {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    background: transparent;
    border: none;
    font-family: $font-serif;
    font-size: 0.875rem;
    color: $vermillion;
    cursor: pointer;
    transition: all $transition-fast;
    
    &:hover {
      gap: $spacing-sm;
    }
  }
  
  &__poems-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: $spacing-lg;
  }
  
  &__collections-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: $spacing-lg;
  }
  
  &__loading {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: $spacing-lg;
  }
  
  &__daily-poem {
    background: rgba($ink-black, 0.02);
    border-radius: $radius-lg;
    overflow: hidden;
  }
  
  &__daily-poem-slide {
    padding: $spacing-xl;
    min-height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  &__daily-poem-content {
    text-align: center;
    max-width: 600px;
  }
  
  &__daily-poem-dynasty {
    font-size: 0.875rem;
    color: $cyan-blue;
    padding: $spacing-xs $spacing-sm;
    background: rgba($cyan-blue, 0.1);
    border-radius: $radius-sm;
    margin-bottom: $spacing-md;
  }
  
  &__daily-poem-title {
    font-family: $font-display;
    font-size: 2.5rem;
    color: $ink-black;
    margin-bottom: $spacing-sm;
    
    @media screen and (max-width: $breakpoint-md) {
      font-size: 1.8rem;
    }
  }
  
  &__daily-poem-author {
    font-size: 1rem;
    color: $dark-gray;
    margin-bottom: $spacing-lg;
  }
  
  &__daily-poem-text {
    p {
      font-size: 1.25rem;
      line-height: 2.5;
      color: $ink-black;
      font-family: $font-serif;
      
      @media screen and (max-width: $breakpoint-md) {
        font-size: 1rem;
      }
    }
  }
  
  &__features {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: $spacing-xl;
    padding: $spacing-xxl 0;
  }
  
  &__feature-card {
    text-align: center;
    padding: $spacing-xl $spacing-md;
    background: rgba($ink-black, 0.02);
    border-radius: $radius-lg;
    transition: all $transition-normal;
    
    &:hover {
      box-shadow: $shadow-md;
      transform: translateY(-4px);
    }
  }
  
  &__feature-icon {
    width: 80px;
    height: 80px;
    margin: 0 auto $spacing-md;
    background: rgba($vermillion, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: $vermillion;
  }
  
  &__feature-title {
    font-family: $font-display;
    font-size: 1.25rem;
    color: $ink-black;
    margin-bottom: $spacing-sm;
  }
  
  &__feature-description {
    font-size: 0.875rem;
    color: $dark-gray;
    line-height: 1.6;
  }
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(30px, -30px);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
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
