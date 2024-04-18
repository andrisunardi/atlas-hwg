<script setup lang="ts">
import { FaqContactUsData } from "@/data/super-club/faq"

definePageMeta({
  layout: "dark-alt",
})

const _faq = useFaq()
const _page = usePage()
const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "faq")
  pagedata.value = getPage
  _faq.getFaq(NIGHT_CLUB_OUTLET_ID)
})
</script>
<template>
  <div>
    <PagesFaqList
      v-if="pagedata"
      :title="pagedata.title"
      :data="_faq.faqList"
    />
    <PagesFaqContact :data="FaqContactUsData()" />
  </div>
</template>
