<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _controller = useOffers()

const slug: any = route?.params?.slug
const offerData: any = await _controller.getDetail(slug, BEACH_CLUB_OUTLET_ID)

const metaTag = {
  title: offerData.meta.title,
  image: offerData.img || "",
  description: offerData.meta.description,
}

useSeoMeta({
  title: metaTag.title,
  ogImage: metaTag.image,
  description: metaTag.description,
  twitterTitle: metaTag.title,
  twitterImage: metaTag.image,
  twitterDescription: metaTag.description,
})
</script>

<template>
  <div>
    <PagesOffersDetail v-if="offerData" :data="offerData" />
  </div>
</template>
