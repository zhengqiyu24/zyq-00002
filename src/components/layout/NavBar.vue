<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Menu, X, BookOpen, Landmark, Heart } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'
import { useFavoritesStore } from '@/stores/favorites'

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const favoritesStore = useFavoritesStore()

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navItems = [
  { name: '首页', path: '/', icon: BookOpen },
  { name: '诗词典籍', path: '/poems', icon: BookOpen },
  { name: '古物展馆', path: '/collections', icon: Landmark },
  { name: '我的收藏', path: '/favorites', icon: Heart }
]

const currentPath = computed(() => route.path)

function handleScroll(): void {
  isScrolled.value = window.scrollY > 50
}

function toggleMobileMenu(): void {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu(): void {
  isMobileMenuOpen.value = false
}

function navigateTo(path: string): void {
  router.push(path)
  closeMobileMenu()
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav
    :class="[
      'navbar',
      { 'navbar--scrolled': isScrolled }
    ]"
  >
    <div class="navbar__container container">
      <div class="navbar__logo" @click="navigateTo('/')">
        <span class="navbar__logo-text">墨韵</span>
        <span class="navbar__logo-sub">古风文创</span>
      </div>
      
      <div class="navbar__menu">
        <button
          v-for="item in navItems"
          :key="item.path"
          :class="[
            'navbar__item',
            { 'navbar__item--active': currentPath === item.path }
          ]"
          @click="navigateTo(item.path)"
        >
          <component :is="item.icon" class="navbar__icon" :size="18" />
          <span class="navbar__text">{{ item.name }}</span>
          <span
            v-if="item.path === '/favorites' && favoritesStore.poemCount + favoritesStore.collectionCount > 0"
            class="navbar__badge"
          >
            {{ favoritesStore.poemCount + favoritesStore.collectionCount }}
          </span>
        </button>
      </div>
      
      <button class="navbar__mobile-toggle" @click="toggleMobileMenu">
        <Menu v-if="!isMobileMenuOpen" :size="24" />
        <X v-else :size="24" />
      </button>
    </div>
    
    <transition name="slide-down">
      <div v-if="isMobileMenuOpen" class="navbar__mobile-menu">
        <button
          v-for="item in navItems"
          :key="item.path"
          :class="[
            'navbar__mobile-item',
            { 'navbar__mobile-item--active': currentPath === item.path }
          ]"
          @click="navigateTo(item.path)"
        >
          <component :is="item.icon" :size="20" />
          <span>{{ item.name }}</span>
          <span
            v-if="item.path === '/favorites' && favoritesStore.poemCount + favoritesStore.collectionCount > 0"
            class="navbar__badge"
          >
            {{ favoritesStore.poemCount + favoritesStore.collectionCount }}
          </span>
        </button>
      </div>
    </transition>
  </nav>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba($paper-white, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba($ink-black, 0.05);
  transition: all $transition-normal;
  
  &--scrolled {
    background: rgba($paper-white, 0.98);
    box-shadow: $shadow-sm;
  }
  
  &__container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 70px;
  }
  
  &__logo {
    display: flex;
    flex-direction: column;
    cursor: pointer;
    
    &-text {
      font-family: $font-display;
      font-size: 1.75rem;
      color: $ink-black;
      line-height: 1;
    }
    
    &-sub {
      font-size: 0.75rem;
      color: $dark-gray;
      letter-spacing: 2px;
    }
  }
  
  &__menu {
    display: flex;
    align-items: center;
    gap: $spacing-lg;
    
    @media screen and (max-width: $breakpoint-md) {
      display: none;
    }
  }
  
  &__item {
    position: relative;
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    padding: $spacing-xs $spacing-sm;
    background: transparent;
    border: none;
    font-family: $font-serif;
    font-size: 1rem;
    color: $ink-black;
    cursor: pointer;
    transition: all $transition-fast;
    
    &:hover {
      color: $vermillion;
    }
    
    &--active {
      color: $vermillion;
      
      &::after {
        content: '';
        position: absolute;
        bottom: -2px;
        left: 50%;
        transform: translateX(-50%);
        width: 20px;
        height: 2px;
        background: $vermillion;
      }
    }
    
    &__icon {
      display: none;
    }
  }
  
  &__badge {
    position: absolute;
    top: -8px;
    right: -8px;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    background: $vermillion;
    color: $paper-white;
    font-size: 0.625rem;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  &__mobile-toggle {
    display: none;
    background: transparent;
    border: none;
    color: $ink-black;
    cursor: pointer;
    padding: $spacing-xs;
    
    @media screen and (max-width: $breakpoint-md) {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  
  &__mobile-menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: $paper-white;
    box-shadow: $shadow-md;
    border-top: 1px solid rgba($ink-black, 0.05);
    padding: $spacing-sm 0;
    
    @media screen and (min-width: $breakpoint-md) {
      display: none;
    }
  }
  
  &__mobile-item {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    width: 100%;
    padding: $spacing-sm $spacing-md;
    background: transparent;
    border: none;
    font-family: $font-serif;
    font-size: 1rem;
    color: $ink-black;
    cursor: pointer;
    transition: all $transition-fast;
    position: relative;
    
    &:hover {
      background: rgba($ink-black, 0.02);
      color: $vermillion;
    }
    
    &--active {
      background: rgba($vermillion, 0.05);
      color: $vermillion;
    }
  }
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all $transition-normal;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
