<script setup lang="ts">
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
      rel: "canonical",
      href: `${config.public.rootUrl}/beach-club/news/${slug}`,
    },
    {
      rel: "alternate",
      hreflang: "en-au",
      href: `${config.public.rootUrl}/beach-club/news/${slug}`,
    },
  ],
})

useSeoMeta({
  title: data[0]?.seo?.title,
  ogTitle: data[0]?.seo?.title,
  description: data[0]?.seo?.description,
  ogDescription: data[0]?.seo?.description,
  ogImage: data[0]?.seo?.image,
  twitterTitle: data[0]?.seo?.title,
  twitterDescription: data[0]?.seo?.description,
  twitterImage: data[0]?.seo?.image,
})
</script>

<template>
  <div>
    <PagesNewsDetailMain :data="data[0]" />
  </div>
</template>
