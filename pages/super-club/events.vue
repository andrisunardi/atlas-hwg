<script setup lang="ts">
import { NIGHT_CLUB_OUTLET_ID } from "~/utils/Constants"

import { whatsonBannerData, whatsonEventData } from "@/data/super-club/whats-on"

definePageMeta({
  layout: "dark",
})

const _controller = useEvents()

onMounted(() => {
  _controller.getList(NIGHT_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="Events | Atlas Beach Fest" />
    <PagesWhatsonBanner :data="whatsonBannerData()" />
    <PagesWhatsonEventList :data="whatsonEventData(_controller)" />
  </div>
</template>
