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
    const targetRect = targetElement.getBoundingClientRect()
    const scrollTopPosition = window.scrollY + targetRect.top - 98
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
