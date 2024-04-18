<script setup lang="ts">
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

import { whatsonBannerData, whatsonEventData } from "@/data/beach-club/whats-on"

const _controller = useEvents()
const _page = usePage()

const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(BEACH_CLUB_OUTLET_ID, "events")
  pagedata.value = getPage

  _controller.getList(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="Events | Atlas Beach Fest" />
    <PagesWhatsonBanner v-if="pagedata" :data="whatsonBannerData(pagedata)" />
    <PagesWhatsonEventList :data="whatsonEventData(_controller)" />
  </div>
</template>
