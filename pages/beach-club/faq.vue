<script setup lang="ts">
import { FaqContactUsData } from "@/data/beach-club/faq"

definePageMeta({
  layout: "default-alt",
})

useSeoMeta({
  title: "FAQ | Atlas Beach Fest",
})

const _faq = useFaq()
const _page = usePage()
const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "faq")
const faqList = await _faq.getFaq(BEACH_CLUB_OUTLET_ID)
</script>
<template>
  <div>
    <PagesFaqList v-if="pagedata" :title="pagedata.title" :data="faqList" />
    <PagesFaqContact :data="FaqContactUsData()" />
  </div>
</template>
