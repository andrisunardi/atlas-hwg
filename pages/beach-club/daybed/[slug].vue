<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _experience = useExperience()

onBeforeMount(async () => {
  const slug: any = route?.params?.slug
  const id = slug && slug.split("-")[slug.split("-").length - 1]

  await _experience.getExperienceDetail(id)

  onMounted(() => {
    dataLayer({
      event: "PageView_Daybed_477594907087579",
      meta_event: "PageView_Daybed",
    })
    dataLayer({
      event: "PageView_Daybed_7246300868616716289",
      tiktok_trigger_event: "PageView_Daybed",
    })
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
