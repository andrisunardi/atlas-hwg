<script setup lang="ts">
definePageMeta({
  layout: "dark-alt",
})

const router = useRoute()
const newsStore = useNews()
const slug = router.params.slug.toString()


const data = await newsStore.getNewsDetail(slug)

useSeoMeta({
  title: data[0]?.seo?.title,
  description: data[0]?.seo?.description,
  ogImage: data[0]?.seo?.image,
  twitterTitle: data[0]?.seo?.title,
  twitterDescription: data[0]?.seo?.description,
  twitterImage: data[0]?.seo?.image,
})

</script>

<template>
  <div>
    <PagesNewsDetailMain :data="data[0]" />
    <!-- <PagesNewsDetailOthers :data="NewsOthersData()" /> -->
  </div>
</template>
