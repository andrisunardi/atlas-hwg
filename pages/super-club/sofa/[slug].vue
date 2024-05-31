<script setup lang="ts">
definePageMeta({
  layout: "dark",
})

const route = useRoute()
const _experience = useExperience()

const slug: any = route?.params?.slug
const data = await _experience.getExperienceDetail(slug)
</script>
<template>
  <div>
    <AntiSeo />
    <PagesExperienceDetailExperience v-if="data" :data="data" />
  </div>
</template>
