<script setup lang="ts">
import {
  privateEventsBannerData,
  privateEventsEventsData,
  privateEventsWeddingData,
  privateEventsStoriesData,
  privateEventsContactData,
} from "@/data/super-club/private-events"

const store = usePrivateBookings()
const _page = usePage()
const pagedata = await _page.getPage(
  NIGHT_CLUB_OUTLET_ID,
  "vip-private-bookings"
)
const storiesData = await store.getStories(NIGHT_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>

<template>
  <div>
    <!-- <PagesPrivateEventsBanner :data="privateEventsBannerData()" /> -->
    <!-- <PagesPrivateEventsEvent :data="privateEventsEventsData()" /> -->
    <h1 class="d-none">
      VIP AND PRIVATE BOOKINGS AT ATLAS SUPER CLUB BALI BALI
    </h1>
    <PagesPrivateEventsWedding
      v-if="pagedata"
      :data="privateEventsWeddingData(pagedata)"
    />
    <PagesPrivateEventsStories :data="privateEventsStoriesData(storiesData)" />
    <PagesPrivateEventsContact :data="privateEventsContactData()" />
  </div>
</template>
