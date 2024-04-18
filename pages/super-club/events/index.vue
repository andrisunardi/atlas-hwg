<script setup lang="ts">
import { NIGHT_CLUB_OUTLET_ID } from "~/utils/Constants"

import { whatsonBannerData, whatsonEventData } from "@/data/super-club/whats-on"

definePageMeta({
  layout: "dark",
})

const _controller = useEvents()
const _page = usePage()

const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "events")
  pagedata.value = getPage

  _controller.getList(NIGHT_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="Events | Atlas Beach Fest" />
    <PagesWhatsonBanner v-if="pagedata" :data="whatsonBannerData(pagedata)" />
    <PagesWhatsonEventList :data="whatsonEventData(_controller)" />
  </div>
</template>
