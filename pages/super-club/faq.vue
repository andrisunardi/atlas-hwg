<script setup lang="ts">
import { FaqContactUsData } from "@/data/super-club/faq"

definePageMeta({
  layout: "dark-alt",
})

useSeoMeta({
  title: "FAQ | Atlas Beach Fest",
})

const _faq = useFaq()
const _page = usePage()
const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "faq")
const faqList = await _faq.getFaq(NIGHT_CLUB_OUTLET_ID)
</script>
<template>
  <div>
    <PagesFaqList v-if="pagedata" :title="pagedata.title" :data="faqList" />
    <PagesFaqContact :data="FaqContactUsData()" />
  </div>
</template>
