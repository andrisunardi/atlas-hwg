<script setup lang="ts">
definePageMeta({
  layout: "dark-alt",
})

const route = useRoute()
const _controller = useEvents()

const slug: any = route?.params?.slug
const id = slug && slug.split("-")[slug.split("-").length - 1]

const eventData: any = await _controller.getEventDetail(id)
const metaTag = {
  title: `${
    eventData.title || ""
  } At Atlas Beach Club Bali - Events | Atlas Beach Fest`,
  image: eventData.img,
}
</script>

<template>
  <div>
    <AntiSeo
      :title="metaTag.title || 'Events | Atlas Beach Fest'"
      :image="metaTag.image || ''"
    />
    <PagesWhatsonDetail :data="eventData" />
  </div>
</template>
