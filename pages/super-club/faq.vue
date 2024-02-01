<script setup lang="ts">
import { FaqContactUsData } from "@/data/super-club/faq"

definePageMeta({
  layout: "dark-alt",
})

const _faq = useFaq()

onMounted(async () => {
  await _faq.getFaq(NIGHT_CLUB_OUTLET_ID)
})
</script>
<template>
  <div>
    <PagesFaqList :data="_faq.faqList" />
    <PagesFaqContact :data="FaqContactUsData()" />
  </div>
</template>
