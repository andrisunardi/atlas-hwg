<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const router = useRoute()
const newsStore = useNews()
const slug = router.params.slug.toString()

// ================= Auto navigate to new url =================
await navigateTo(`/news/${slug}`)
// ================= Auto navigate to new url =================

const config = useRuntimeConfig()
const data = await newsStore.getNewsDetail(slug)

useHead({
  link: [
    {
      rel: "alternate",
      hreflang: "en-au",
      href: `${config.public.rootUrl}/super-club/news/${slug}`,
    },
  ],
})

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
