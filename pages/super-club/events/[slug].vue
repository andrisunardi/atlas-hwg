<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _controller = useEvents()

const slug: any = route?.params?.slug
// const id = slug && slug.split("-")[slug.split("-").length - 1]

const eventData: any = await _controller.getEventDetail(
  slug,
  NIGHT_CLUB_OUTLET_ID
)
const metaTag = {
  title: `${
    eventData?.title || ""
  } At Atlas Beach Club Bali - Events | Atlas Beach Fest`,
  image: eventData?.img,
}

useSeoMeta({
  title: metaTag?.title,
  ogImage: metaTag?.image,
  twitterTitle: metaTag?.title,
  twitterImage: metaTag?.image,
})
</script>

<template>
  <div>
    <PagesWhatsonDetail v-if="eventData" :data="eventData" />
  </div>
</template>
