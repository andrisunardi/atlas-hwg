<script setup lang="ts">
import { dataLayer } from "@/utils/Utils"

definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _experience = useExperience()

const slug: any = route?.params?.slug
const data = await _experience.getExperienceDetail(slug)

onMounted(() => {
  dataLayer({
    event: "PageView_Daybed_11011976309",
    conversion_label: "oG_-CNLon50YEPXY9YIp",
  })
})
</script>
<template>
  <div>
    <AntiSeo />
    <PagesExperienceDetailExperience v-if="data" :data="data" />
  </div>
</template>
