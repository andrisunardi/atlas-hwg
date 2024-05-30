<script setup lang="ts">
import { dataLayer } from "@/utils/Utils"

definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _experience = useExperience()

const slug: any = route?.params?.slug
const id = slug && slug.split("-")[slug.split("-").length - 1]

await _experience.getExperienceDetail(id)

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
    <PagesExperienceDetailExperience
      v-if="_experience.experienceDetail"
      :data="_experience.experienceDetail"
    />
  </div>
</template>
