<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const _controller = useEvents()

onMounted(() => {
  const slug: any = route?.params?.slug
  const id = slug && slug.split("-")[slug.split("-").length - 1]

  _controller.getEventDetail(id)
})
</script>

<template>
  <div>
    <AntiSeo
      :title="`${_controller.eventDetail.title || ''} ${
        _controller.eventDetail.title ? '-' : ''
      } Events | Atlas
    Beach Fest`"
    />
    <PagesWhatsonDetail />
  </div>
</template>
