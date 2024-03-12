<script setup lang="ts">
import { usePrivateBookings } from "@/composables/usePrivateBookings"

import {
  privateEventsBannerData,
  privateEventsEventsData,
  privateEventsWeddingData,
  privateEventsStoriesData,
  privateEventsContactData,
} from "@/data/beach-club/private-events"

const store = usePrivateBookings()

onMounted(async () => {
  await store.getStories(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="VIP & Private Bookings | Atlas Beach Fest" />
    <!-- <PagesPrivateEventsBanner :data="privateEventsBannerData()" /> -->
    <PagesPrivateEventsEvent :data="privateEventsEventsData()" />
    <PagesPrivateEventsWedding :data="privateEventsWeddingData()" />
    {{ store.stories }}
    <PagesPrivateEventsStories
      :data="privateEventsStoriesData(store.stories)"
    />
    <PagesPrivateEventsContact :data="privateEventsContactData()" />
  </div>
</template>
