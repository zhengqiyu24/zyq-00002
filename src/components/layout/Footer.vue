<script setup lang="ts">
import { BookOpen, Landmark, Heart, Mail } from 'lucide-vue-next'

const links = [
  { name: '诗词典籍', path: '/poems', icon: BookOpen },
  { name: '古物展馆', path: '/collections', icon: Landmark },
  { name: '我的收藏', path: '/favorites', icon: Heart }
]
</script>

<template>
  <footer class="footer">
    <div class="footer__container container">
      <div class="footer__section footer__section--logo">
        <div class="footer__logo">
          <span class="footer__logo-text">墨韵</span>
          <span class="footer__logo-sub">古风文创</span>
        </div>
        <p class="footer__description">
          传承千年文化，品味古韵之美
        </p>
      </div>
      
      <div class="footer__section">
        <h3 class="footer__title">探索</h3>
        <ul class="footer__links">
          <li v-for="link in links" :key="link.path">
            <a :href="link.path" class="footer__link">
              <component :is="link.icon" :size="16" />
              {{ link.name }}
            </a>
          </li>
        </ul>
      </div>
      
      <div class="footer__section">
        <h3 class="footer__title">联系我们</h3>
        <ul class="footer__links">
          <li>
            <a href="mailto:contact@moyun.com" class="footer__link">
              <Mail :size="16" />
              contact@moyun.com
            </a>
          </li>
        </ul>
      </div>
    </div>
    
    <div class="footer__bottom">
      <div class="footer__copyright">
        <p>&copy; 2024 墨韵古风文创. 保留所有权利.</p>
        <p>传承中华文化，弘扬古典美学</p>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.footer {
  background: $ink-black;
  color: rgba($paper-white, 0.8);
  padding: $spacing-xl 0;
  
  &__container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: $spacing-xl;
    margin-bottom: $spacing-xl;
  }
  
  &__section {
    &--logo {
      grid-column: span 1;
      
      @media screen and (max-width: $breakpoint-md) {
        grid-column: span 1;
      }
    }
  }
  
  &__logo {
    display: flex;
    flex-direction: column;
    margin-bottom: $spacing-sm;
    
    &-text {
      font-family: $font-display;
      font-size: 1.5rem;
      color: $paper-white;
      line-height: 1;
    }
    
    &-sub {
      font-size: 0.75rem;
      color: rgba($paper-white, 0.6);
      letter-spacing: 2px;
    }
  }
  
  &__description {
    font-size: 0.875rem;
    line-height: 1.8;
    color: rgba($paper-white, 0.6);
    max-width: 250px;
  }
  
  &__title {
    font-family: $font-display;
    font-size: 1rem;
    color: $paper-white;
    margin-bottom: $spacing-md;
    padding-bottom: $spacing-xs;
    border-bottom: 1px solid rgba($paper-white, 0.1);
  }
  
  &__links {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  &__link {
    display: flex;
    align-items: center;
    gap: $spacing-xs;
    font-size: 0.875rem;
    color: rgba($paper-white, 0.6);
    text-decoration: none;
    padding: $spacing-xs 0;
    transition: all $transition-fast;
    
    &:hover {
      color: $vermillion;
    }
  }
  
  &__bottom {
    border-top: 1px solid rgba($paper-white, 0.1);
    padding-top: $spacing-lg;
  }
  
  &__copyright {
    text-align: center;
    
    p {
      font-size: 0.75rem;
      color: rgba($paper-white, 0.4);
      margin: $spacing-xs 0;
    }
  }
}
</style>
