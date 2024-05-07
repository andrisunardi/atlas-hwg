<script setup lang="ts">
import {
  experienceBannerData,
  experienceListData,
  experienceSocialHubsData,
} from "@/data/beach-club/experience"

definePageMeta({
  layout: "default-alt",
})

const _section = useSection()
const _page = usePage()
const pagedata = ref(null)
const _controller = useExperience()


onBeforeMount(async () => {
  const getPage = await _page.getPage(BEACH_CLUB_OUTLET_ID, "experience")
  pagedata.value = getPage

  _section.getSection(BEACH_CLUB_OUTLET_ID)

  _controller.getListPublicSpace(BEACH_CLUB_OUTLET_ID)

})
</script>

<template>
  <div>
    <AntiSeo />
    <div class="py-5" />
    <PagesExperienceBanner
      v-if="pagedata"
      :data="experienceBannerData(pagedata)"
    />
    <PagesExperienceListExperience :data="experienceListData(_section)" />
    <PagesExperienceSocialHubs :data="experienceSocialHubsData(_controller)" />

  </div>
</template>
