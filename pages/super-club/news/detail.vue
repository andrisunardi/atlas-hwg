<script setup lang="ts">
import { useGlobalStore } from "@/store/global"
import { NewsOthersData } from "@/data/super-club/news-detail"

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
    <AntiSeo
      title="SANDIAGA UNO DECLARES ATLAS BEACH BEST AS THE LARGEST CLUB IN THE WORLD | Atlas Beach Club"
    />
    <PagesNewsDetailMain />
    <PagesNewsDetailOthers :data="NewsOthersData()" />
  </div>
</template>
