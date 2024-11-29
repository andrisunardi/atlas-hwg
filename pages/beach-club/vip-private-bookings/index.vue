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
const _page = usePage()
const pagedata = await _page.getPage(
  BEACH_CLUB_OUTLET_ID,
  "vip-private-bookings"
)
const storiesData = await store.getStories(BEACH_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>

<template>
  <div>
    <h1 class="d-none">VIP AND PRIVATE BOOKINGS AT ATLAS BEACH CLUB BALI</h1>
    <!-- <PagesPrivateEventsBanner :data="privateEventsBannerData()" /> -->
    <PagesPrivateEventsEvent
      v-if="pagedata"
      :data="privateEventsEventsData(pagedata)"
    />
    <PagesPrivateEventsWedding :data="privateEventsWeddingData()" />
    <PagesPrivateEventsStories :data="privateEventsStoriesData(storiesData)" />
    <PagesPrivateEventsContact :data="privateEventsContactData()" />
  </div>
</template>
