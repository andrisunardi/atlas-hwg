<template>
  <NuxtLoadingIndicator />
  <GlobalLoader />
  <div v-if="!loaderState">
    <GlobalNavbar />
    <slot></slot>
    <GlobalFooter />
  </div>
</template>

<script setup>
import "swiper/css"
import "swiper/css/navigation"
import GlobalNavbar from "@/components/global/navbar.vue"
import GlobalFooter from "@/components/global/footer.vue"
import GlobalLoader from "@/components/global/loader.vue"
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

<style></style>
