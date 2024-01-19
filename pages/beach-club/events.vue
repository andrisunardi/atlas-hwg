<script setup lang="ts">
import { whatsonBannerData, whatsonEventData } from "@/data/beach-club/whats-on"

// Store
const store = useEvents()
const { allEventsGetter } = store

// Functions
onMounted(() => {
  store.getAllEvents("all")
})
</script>

<template>
  <div>
    <AntiSeo title="Whats On Atlas?" />
    <PagesWhatsonBanner :data="whatsonBannerData()" />
    <PagesWhatsonEventList :data="whatsonEventData()" />
  </div>
</template>
