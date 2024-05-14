<script setup lang="ts">
definePageMeta({
  layout: "dark",
})

const route = useRoute()
const _experience = useExperience()

onMounted(async () => {
  const slug: any = route?.params?.slug
  const id = slug && slug.split("-")[slug.split("-").length - 1]

  await _experience.getExperienceDetail(id)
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
