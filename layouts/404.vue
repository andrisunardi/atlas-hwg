<template>
  <div>
    <NuxtLoadingIndicator />
    <GlobalLoader />
    <div :class="loaderState ? 'd-none' : ''">
      <GlobalNavbar />
      <slot />
      <GlobalFooter :outlet_id="BEACH_CLUB_OUTLET_ID" />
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
  // initSmoothScrolling()
  document.documentElement.style.setProperty("--primary", "#12C9D3")
  document.documentElement.style.setProperty("--secondary", "#374299")
  document.documentElement.style.setProperty("--modal-bg", "#ffffff")
  document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")
  setTimeout(() => {
    store.loader = false
  }, 1500)
})
</script>

<style></style>
