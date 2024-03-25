<template>
  <div>
    <NuxtLoadingIndicator />
    <GlobalLoader />
    <div :class="loaderState ? 'd-none' : ''">
      <slot />
    </div>
  </div>
</template>

<script setup>
import GlobalLoader from "@/components/global/loader.vue"
import { computed, onMounted } from "vue"
import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

const loaderState = computed(() => {
  return store.loader
})

useHead({
  bodyAttrs: {
    class: `bd-landing`,
  },
})

onMounted(() => {
  document.documentElement.style.setProperty("--primary", "#12C9D3")
  document.documentElement.style.setProperty("--secondary", "#374299")
  document.documentElement.style.setProperty("--modal-bg", "#ffffff")
  document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")
  setTimeout(() => {
    store.loader = false
  }, 1500)
})
</script>
