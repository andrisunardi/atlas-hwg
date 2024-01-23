<script setup lang="ts">
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

import { whatsonBannerData, whatsonEventData } from "@/data/beach-club/whats-on"

const _controller = useEvents()

onMounted(() => {
  _controller.getList(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="Events | Atlas Beach Fest" />
    <PagesWhatsonBanner :data="whatsonBannerData()" />
    <PagesWhatsonEventList :data="whatsonEventData(_controller)" />
  </div>
</template>
