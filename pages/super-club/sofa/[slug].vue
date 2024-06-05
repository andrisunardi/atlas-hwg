<script setup lang="ts">
definePageMeta({
  layout: "dark",
})

const route = useRoute()
const _experience = useExperience()

const slug: any = route?.params?.slug
const data = await _experience.getExperienceDetail(slug)

useSeoMeta({
  title: `${data.title || data.name} | Atlas Beach Fest`,
})
</script>

<template>
  <div>
    <PagesExperienceDetailExperience v-if="data" :data="data" />
  </div>
</template>
