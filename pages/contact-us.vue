<template wew="asdasdas">
  <AntiSeo title="Contact Us" />
  <PagesContactusHeader />
  <!-- <PagesContactusSocialMediaSection /> -->
</template>

<script setup lang="ts">
import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

onMounted(() => {
  store.navbarAlt = true
})
</script>

<style></style>
