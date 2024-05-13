<script setup lang="ts">
definePageMeta({
  layout: "dark-alt",
})

const route = useRoute()
const _controller = useEvents()

const metaTag = ref({
  title: "",
  image: "",
})

onMounted(async () => {
  const slug: any = route?.params?.slug
  const id = slug && slug.split("-")[slug.split("-").length - 1]

  await _controller.getEventDetail(id)

  metaTag.value = {
    title: `${
      _controller.eventDetail.title || ""
    } At Atlas Beach Club Bali - Events | Atlas Beach Fest`,
    image: _controller.eventDetail.img,
  }

  dataLayer({
    event: "PageView_Event_477594907087579",
    meta_event: "PageView_Event",
  })
  dataLayer({
    event: "PageView_Event_7246300868616716289",
    tiktok_trigger_event: "PageView_Event",
  })
})
</script>

<template>
  <div>
    <AntiSeo
      :title="metaTag.title || 'Events | Atlas Beach Fest'"
      :image="metaTag.image || ''"
    />
    <PagesWhatsonDetail />
  </div>
</template>
