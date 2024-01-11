<script setup lang="ts">
const { data, idScroll } = defineProps({
  data: {
    type: Object,
    required: true,
  },
  idScroll: {
    type: String,
    required: true,
  },
})

const scrollClick = () => {
  const targetElement = document.getElementById(idScroll)

  if (targetElement) {
    // Get the bounding client rectangle of the target element
    const targetRect = targetElement.getBoundingClientRect()
    // Calculate the scroll position that includes the desired margin (50px in this example)
    const scrollTopPosition = window.scrollY + targetRect.top - 98
    // Scroll to the new position
    window.scrollTo({ top: scrollTopPosition, behavior: "smooth" })
  }
}
</script>
<template>
  <section :class="data.args.sectionName">
    <SectionCover v-bind="data">
      <div class="scroll-hint">
        <AntiButton variant="" class="btn-hint" @click="scrollClick">
          <span class="hint-text">DISCOVER PARADISE</span>
          <div class="hint-chevron">
            <span class="chevron-1" />
            <span class="chevron-2" />
          </div>
        </AntiButton>
      </div>
    </SectionCover>
  </section>
</template>

<style></style>
