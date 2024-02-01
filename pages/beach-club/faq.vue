<script setup lang="ts">
import { FaqContactUsData } from "@/data/beach-club/faq"

definePageMeta({
  layout: "default-alt",
})

const _faq = useFaq()

onMounted(async () => {
  await _faq.getFaq(BEACH_CLUB_OUTLET_ID)
})
</script>
<template>
  <div>
    <PagesFaqList :data="_faq.faqList" />
    <PagesFaqContact :data="FaqContactUsData()" />
  </div>
</template>
