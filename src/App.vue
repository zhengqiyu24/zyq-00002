<script setup lang="ts">
import NavBar from '@/components/layout/NavBar.vue'
import Footer from '@/components/layout/Footer.vue'
</script>

<template>
  <div class="app">
    <NavBar />
    <main class="app__main">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<style scoped lang="scss">
@import '@/assets/styles/variables.scss';

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: $paper-bg;
  
  &__main {
    flex: 1;
  }
}
</style>
