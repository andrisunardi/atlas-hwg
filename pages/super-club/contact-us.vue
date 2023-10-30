<script setup lang="ts">
import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

onMounted(() => {
  store.navbarAlt = true
})

onUnmounted(() => {
  store.navbarAlt = false
})

definePageMeta({
  layout: "dark",
})
</script>
<template>
  <div>
    <AntiSeo title="Contact Us" />
    <PagesContactusHeader />
    <PagesContactusLocation />
    <PagesContactusInstagram />
    <PagesContactusSocials />
  </div>
</template>

<style></style>
