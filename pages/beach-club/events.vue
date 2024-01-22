<script setup lang="ts">
import { whatsonBannerData, whatsonEventData } from "@/data/beach-club/whats-on"

const _controller = useEvents()

onMounted(() => {
  _controller.getList()
})
</script>

<template>
  <div>
    <AntiSeo title="Whats On Atlas?" />
    <PagesWhatsonBanner :data="whatsonBannerData()" />
    <PagesWhatsonEventList :data="whatsonEventData(_controller)" />
  </div>
</template>
