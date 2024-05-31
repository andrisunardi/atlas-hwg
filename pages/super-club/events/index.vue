<script setup lang="ts">
import { NIGHT_CLUB_OUTLET_ID } from "~/utils/Constants"

import { whatsonBannerData, whatsonEventData } from "@/data/super-club/whats-on"

definePageMeta({
  layout: "dark",
})


useSeoMeta({
  title: "Events | Atlas Beach Fest",
})

const _event = useEvents()
const _page = usePage()

const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "events")
const eventData = await _event.getList(NIGHT_CLUB_OUTLET_ID)
</script>

<template>
  <div>
    <PagesWhatsonBanner v-if="pagedata" :data="whatsonBannerData(pagedata)" />
    <PagesWhatsonEventList :data="whatsonEventData(eventData)" />
  </div>
</template>
