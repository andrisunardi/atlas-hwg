import { ref, onMounted, onUnmounted } from "vue"

export function useWindowSize() {
  const isSm = ref(false)
  const isMd = ref(false)
  const isLg = ref(false)
  const isXl = ref(false)

  function checkWindowSize() {
    isSm.value = window.innerWidth < 600
    isMd.value = window.innerWidth >= 600 && window.innerWidth < 900
    isLg.value = window.innerWidth >= 900 && window.innerWidth < 1200
    isXl.value = window.innerWidth >= 1200
  }

  onMounted(() => {
    checkWindowSize() // Initialize values
    window.addEventListener("resize", checkWindowSize)
    window.addEventListener("orientationchange", checkWindowSize)
  })

  onUnmounted(() => {
    window.removeEventListener("resize", checkWindowSize)
    window.addEventListener("orientationchange", checkWindowSize)
  })

  return { isSm, isMd, isLg, isXl }
}
