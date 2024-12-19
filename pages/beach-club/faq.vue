<script setup lang="ts">
import { FaqContactUsData } from "@/data/beach-club/faq"

definePageMeta({
  layout: "default-alt",
})

const _faq = useFaq()
const _page = usePage()
const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "faq")
const faqList = await _faq.getFaq(BEACH_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>
<template>
  <div>
    <PagesFaqList v-if="pagedata" :title="pagedata.title" :data="faqList" />
    <PagesFaqContact :data="FaqContactUsData()" />
  </div>
</template>
