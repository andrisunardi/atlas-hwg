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

useSeoMeta({
  title: "VIP & Private Bookings | Atlas Beach Fest",
})

const store = usePrivateBookings()
const _page = usePage()
const pagedata = await _page.getPage(
  NIGHT_CLUB_OUTLET_ID,
  "vip-private-bookings"
)
const storiesData = await store.getStories(NIGHT_CLUB_OUTLET_ID)
</script>

<template>
  <div>
    <!-- <PagesPrivateEventsBanner :data="privateEventsBannerData()" /> -->
    <!-- <PagesPrivateEventsEvent :data="privateEventsEventsData()" /> -->
    <PagesPrivateEventsWedding
      v-if="pagedata"
      :data="privateEventsWeddingData(pagedata)"
    />
    <PagesPrivateEventsStories :data="privateEventsStoriesData(storiesData)" />
    <PagesPrivateEventsContact :data="privateEventsContactData()" />
  </div>
</template>
