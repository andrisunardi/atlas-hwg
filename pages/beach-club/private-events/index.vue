<script setup lang="ts">
import {
  privateEventsBannerData,
  privateEventsWeddingData,
  privateEventsStoriesData,
  privateEventsContactData,
} from "@/data/beach-club/private-events"
</script>

<template>
  <div>
    <AntiSeo title="Private Events" />
    <PagesPrivateEventsBanner :data="privateEventsBannerData()" />
    <PagesPrivateEventsEvent />
    <PagesPrivateEventsWedding :data="privateEventsWeddingData()" />
    <PagesPrivateEventsStories :data="privateEventsStoriesData()" />
    <PagesPrivateEventsContact :data="privateEventsContactData()" />
  </div>
</template>
