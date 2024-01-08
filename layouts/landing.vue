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

onMounted(() => {
  setTimeout(() => {
    store.loader = false
  }, 1500)
})
</script>
