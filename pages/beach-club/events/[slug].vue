<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _controller = useEvents()

const metaTitle = ref("")

onMounted(async () => {
  const slug: any = route?.params?.slug
  const id = slug && slug.split("-")[slug.split("-").length - 1]

  await _controller.getEventDetail(id)

  metaTitle.value = `${
    _controller.eventDetail.title || ""
  } At Atlas Beach Club Bali - Events | Atlas Beach Fest`
})
</script>

<template>
  <div>
    <AntiSeo :title="metaTitle || 'Events | Atlas Beach Fest'" />
    <PagesWhatsonDetail />
  </div>
</template>
