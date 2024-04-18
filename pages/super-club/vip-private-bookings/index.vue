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

const store = usePrivateBookings()
const _page = usePage()
const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(
    NIGHT_CLUB_OUTLET_ID,
    "vip-private-bookings"
  )
  pagedata.value = getPage

  store.getStories(NIGHT_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="VIP & Private Bookings | Atlas Beach Fest" />
    <!-- <PagesPrivateEventsBanner :data="privateEventsBannerData()" /> -->
    <!-- <PagesPrivateEventsEvent :data="privateEventsEventsData()" /> -->
    <PagesPrivateEventsWedding
      v-if="pagedata"
      :data="privateEventsWeddingData(pagedata)"
    />
    <PagesPrivateEventsStories
      :data="privateEventsStoriesData(store.stories)"
    />
    <PagesPrivateEventsContact :data="privateEventsContactData()" />
  </div>
</template>
