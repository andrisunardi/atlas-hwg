<script setup lang="ts">
definePageMeta({
  layout: "default-alt",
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

  console.log("_controller", _controller.eventDetail)

  metaTag.value = {
    title: `${
      _controller.eventDetail.title || ""
    } At Atlas Beach Club Bali - Events | Atlas Beach Fest`,
    image: _controller.eventDetail.img,
  }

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
