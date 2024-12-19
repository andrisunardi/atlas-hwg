<script setup lang="ts">
import { dataLayer } from "@/utils/Utils"
import Description from "components/pages/about/Description.vue"

definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _experience = useExperience()

const slug: any = route?.params?.slug
const data = await _experience.getExperienceDetail(slug)

const metaTag = {
  title: data.meta_title,
  description: data.meta_description,
  image: data.image_url,
}

useSeoMeta({
  title: metaTag.title,
  description: metaTag.description,
  ogTitle: metaTag.title,
  ogDescription: metaTag.description,
  ogImage: metaTag.image,
  twitterTitle: metaTag.title,
  twitterDescription: metaTag.description,
  twitterImage: metaTag.image,
})

onMounted(() => {
  dataLayer({
    event: "PageView_Daybed_11011976309",
    conversion_label: "oG_-CNLon50YEPXY9YIp",
  })
})
</script>
<template>
  <div>
    <PagesExperienceDetailExperience
      v-if="data"
      :data="data"
      :breadcrumb="`/daybed/${data.title}`"
    />
  </div>
</template>
