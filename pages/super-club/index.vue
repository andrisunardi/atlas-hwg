<script setup lang="ts">
import { homeBannerData } from "@/data/super-club"

definePageMeta({
  layout: "dark",
})

const _controller = useHome()

onMounted(() => {
  _controller.getFeatured()
})
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner :data="homeBannerData()" />
    <PagesHomeUpcomingEvents :data="_controller" />
    <PagesHomeRsvp theme="dark" />
    <PagesHomeMenu />
    <PagesHomeAccess />
    <PagesHomeGallery />
  </div>
</template>
