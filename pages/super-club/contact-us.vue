<script setup lang="ts">
import {
  contactUsHeaderData,
  contactUsLocationData,
  contactUsInstagramData,
  contactUsListData,
} from "@/data/super-club/contact-us"

import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

onMounted(() => {
  store.navbarAlt = true
})

onUnmounted(() => {
  store.navbarAlt = false
})

definePageMeta({
  layout: "dark",
})
</script>
<template>
  <div>
    <AntiSeo title="Contact Us" />
    <PagesContactusHeader :data="contactUsHeaderData()" />
    <PagesContactusLocation :data="contactUsLocationData()" />
    <PagesContactusInstagram :data="contactUsInstagramData()" />
    <PagesContactusSocials :data="contactUsListData()" />
  </div>
</template>

<style></style>
