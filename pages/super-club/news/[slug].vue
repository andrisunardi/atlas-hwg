<script setup lang="ts">
definePageMeta({
  layout: "dark-alt",
})

const router = useRoute()
const newsStore = useNews()
const slug = router.params.slug.toString()

const data = await newsStore.getNewsDetail(slug)
</script>

<template>
  <div>
    <AntiSeo
      :title="data[0]?.seo?.title"
      :description="data[0]?.seo?.description"
      :image="data[0]?.seo?.image"
    />
    <PagesNewsDetailMain :data="data[0]" />
    <!-- <PagesNewsDetailOthers :data="NewsOthersData()" /> -->
  </div>
</template>
