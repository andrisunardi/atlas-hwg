<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _controller = useEvents()

const metaTag = ref({
  title: "",
  image: "",
  description: "",
})

onMounted(async () => {
  const slug: any = route?.params?.slug
  const id = slug && slug.split("-")[slug.split("-").length - 1]

  await _controller.getEventDetail(id)

  metaTag.value = {
    title: `${_controller.eventDetail.title || ""} at Atlas Beach Club Bali`,
    image: _controller.eventDetail.img || "",
    description: _controller.eventDetail.description || "",
  }

  dataLayer({
    event: "PageView_Event_477594907087579",
    meta_event: "PageView_Event",
  })
})
</script>

<template>
  <div>
    <AntiSeo
      :title="metaTag.title"
      :image="metaTag.image"
      :description="metaTag.description"
    />
    <PagesWhatsonDetail />
  </div>
</template>
