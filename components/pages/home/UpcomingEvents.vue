<script setup lang="ts">
import data from "../../data/home/UpcomingEvents.json"
const _controller = useHome()
onMounted(() => {
  _controller.getFeatured()
})
const finalData = {
  ...data,
  args: {
    ...data.args,
    data: [..._controller.$state.events],
  },
}
</script>
<template>
  <section :class="finalData.args.sectionName">
    <SectionGeneral v-bind="finalData" />
  </section>
</template>

<style></style>
