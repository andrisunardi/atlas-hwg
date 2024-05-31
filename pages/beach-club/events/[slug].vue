<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _controller = useEvents()

const slug: any = route?.params?.slug
const id = slug && slug.split("-")[slug.split("-").length - 1]
const eventData: any = await _controller.getEventDetail(id)

const metaTag = {
  title: `${eventData.title || ""} at Atlas Beach Club Bali`,
  image: eventData.img || "",
  description: eventData.description || "",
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
    <PagesWhatsonDetail :data="eventData" />
  </div>
</template>
