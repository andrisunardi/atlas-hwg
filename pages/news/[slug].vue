<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const router = useRoute()
const newsStore = useNews()
const slug = router.params.slug.toString()

const config = useRuntimeConfig()
const newsDetailData = await newsStore.getNewsDetail(slug)

const keywords = newsDetailData?.seo?.keywords
  ?.map((keyword: string) => keyword.trim())
  .join(", ")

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

useHead({
  meta: [{ name: "keywords", content: keywords }],
  script: newsDetailData?.scriptFaq
    ? [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(newsDetailData.scriptFaq),
        },
      ]
    : [],
})

// useSeoMeta({
//   title: newsDetailData[0]?.seo?.title,
//   ogTitle: newsDetailData[0]?.seo?.title,
//   description: newsDetailData[0]?.seo?.description,
//   ogDescription: newsDetailData[0]?.seo?.description,
//   ogImage: newsDetailData[0]?.seo?.image,
//   twitterTitle: newsDetailData[0]?.seo?.title,
//   twitterDescription: newsDetailData[0]?.seo?.description,
//   twitterImage: newsDetailData[0]?.seo?.image,
// })

useSeoMeta({
  title: newsDetailData?.seo?.title,
  ogTitle: newsDetailData?.seo?.title,
  description: newsDetailData?.seo?.description,
  ogDescription: newsDetailData?.seo?.description,
  ogImage: newsDetailData?.seo?.image,
  twitterTitle: newsDetailData?.seo?.title,
  twitterDescription: newsDetailData?.seo?.description,
  twitterImage: newsDetailData?.seo?.image,
})
</script>

<template>
  <div>
    <PagesNewsDetailMain :data="newsDetailData" />
    <!-- <PagesNewsDetailMain :data="newsDetailData[0]" /> -->
  </div>
</template>
