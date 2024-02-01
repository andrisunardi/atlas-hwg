<script setup lang="ts">
import {
  privateEventsBannerData,
  privateEventsEventsData,
  privateEventsWeddingData,
  privateEventsStoriesData,
  privateEventsContactData,
} from "@/data/super-club/private-events"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <AntiSeo title="VIP & Private Bookings | Atlas Beach Fest" />
    <!-- <PagesPrivateEventsBanner :data="privateEventsBannerData()" /> -->
    <!-- <PagesPrivateEventsEvent :data="privateEventsEventsData()" /> -->
    <PagesPrivateEventsWedding :data="privateEventsWeddingData()" />
    <PagesPrivateEventsStories :data="privateEventsStoriesData()" />
    <PagesPrivateEventsContact :data="privateEventsContactData()" />
  </div>
</template>
