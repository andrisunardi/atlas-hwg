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
const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(
    BEACH_CLUB_OUTLET_ID,
    "vip-private-bookings"
  )
  pagedata.value = getPage

  store.getStories(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="VIP & Private Bookings | Atlas Beach Fest" />
    <!-- <PagesPrivateEventsBanner :data="privateEventsBannerData()" /> -->
    <PagesPrivateEventsEvent
      v-if="pagedata"
      :data="privateEventsEventsData(pagedata)"
    />
    <PagesPrivateEventsWedding :data="privateEventsWeddingData()" />
    <PagesPrivateEventsStories
      :data="privateEventsStoriesData(store.stories)"
    />
    <PagesPrivateEventsContact :data="privateEventsContactData()" />
  </div>
</template>
