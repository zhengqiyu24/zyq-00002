import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  const loading = ref(false)
  const showMobileMenu = ref(false)
  const currentPage = ref('home')

  function setLoading(value: boolean): void {
    loading.value = value
  }

  function toggleMobileMenu(): void {
    showMobileMenu.value = !showMobileMenu.value
  }

  function closeMobileMenu(): void {
    showMobileMenu.value = false
  }

  function setCurrentPage(page: string): void {
    currentPage.value = page
  }

  return {
    loading,
    showMobileMenu,
    currentPage,
    setLoading,
    toggleMobileMenu,
    closeMobileMenu,
    setCurrentPage
  }
})
