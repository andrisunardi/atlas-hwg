<template>
  <div>
    <AntiSeo />
    <PagesSuperClubBanner :data="bannerSuperClub" />
    <PagesSuperClubUpcomingEvents />
    <PagesSuperClubRsvp />
    <PagesSuperClubGallery />
  </div>
</template>

<script setup lang="ts">
import { bannerSuperClub } from "@/components/data"

useHead({
  bodyAttrs: {
    class: `bd-dark`,
  },
})

onMounted(() => {
  document.documentElement.style.setProperty("--primary", "#EE9522")
})
</script>

<style></style>
