import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Poems from '@/views/Poems.vue'
import PoemDetail from '@/views/PoemDetail.vue'
import Collections from '@/views/Collections.vue'
import CollectionDetail from '@/views/CollectionDetail.vue'
import Favorites from '@/views/Favorites.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/poems',
    name: 'Poems',
    component: Poems
  },
  {
    path: '/poems/:id',
    name: 'PoemDetail',
    component: PoemDetail
  },
  {
    path: '/collections',
    name: 'Collections',
    component: Collections
  },
  {
    path: '/collections/:id',
    name: 'CollectionDetail',
    component: CollectionDetail
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: Favorites
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0, behavior: 'smooth' }
  }
})

export default router
