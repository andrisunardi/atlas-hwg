<script setup lang="ts">
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

import { whatsonBannerData, whatsonEventData } from "@/data/beach-club/whats-on"

const _page = usePage()
const _event = useEvents()

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "events")
const eventData = await _event.getList(BEACH_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>

<template>
  <div>
    <h1 class="d-none">UPCOMING EVENTS AT ATLAS BEACH CLUB BALI</h1>
    <PagesWhatsonBanner v-if="pagedata" :data="whatsonBannerData(pagedata)" />
    <PagesWhatsonEventList :data="whatsonEventData(eventData)" />
  </div>
</template>
