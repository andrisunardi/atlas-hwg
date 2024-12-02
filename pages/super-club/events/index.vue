<script setup lang="ts">
import { NIGHT_CLUB_OUTLET_ID } from "~/utils/Constants"

import { whatsonBannerData, whatsonEventData } from "@/data/super-club/whats-on"

const _event = useEvents()
const _page = usePage()

const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "events")
const eventData = await _event.getList(NIGHT_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>

<template>
  <div>
    <h1 class="d-none">UPCOMING EVENTS AT ATLAS SUPER CLUB BALI</h1>
    <PagesWhatsonBanner v-if="pagedata" :data="whatsonBannerData(pagedata)" />
    <PagesWhatsonEventList :data="whatsonEventData(eventData)" />
  </div>
</template>
