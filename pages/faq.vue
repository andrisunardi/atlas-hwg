<script setup lang="ts">
import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

onMounted(() => {
  store.navbarAlt = true
})

onUnmounted(() => {
  store.navbarAlt = false
})
</script>
<template>
  <div>
    <PagesFaqList />
    <PagesFaqContact />
  </div>
</template>
