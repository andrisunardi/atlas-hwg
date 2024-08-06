<template>
  <div>
    <NuxtLoadingIndicator />
    <GlobalLoader />
    <div :class="loaderState ? 'd-none' : ''">
      <GlobalNavbar />
      <slot />
      <GlobalFooter />
    </div>
    <ModalsContainer />
  </div>
</template>

<script setup>
import { ModalsContainer } from "vue-final-modal"

import "swiper/css"
import "swiper/css/navigation"
import GlobalNavbar from "@/components/global/navbar.vue"
import GlobalFooter from "@/components/global/footer.vue"
import GlobalLoader from "@/components/global/loader.vue"
// import initSmoothScrolling from "@/hooks/useSmoothScrolling"
import { computed, onMounted } from "vue"
import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

const loaderState = computed(() => {
  return store.loader
})

onMounted(() => {
  setTimeout(() => {
    store.loader = false
  }, 1500)
})
</script>
