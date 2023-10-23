<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const [trigger, anim] = useScrollAnim()

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="sc-about-collaborate pt-main" ref="trigger">
    <div class="container pb-3">
      <p class="text-muted text-uppercase mb-0">Collaborative</p>
      <h2 class="collaborate-title">
        Be a Part <br class="d-md-none" />
        of The <br class="d-md-none" />
        Party
      </h2>
    </div>
    <div class="row row-0">
      <div
        v-for="(item, i) in data.args.data"
        :key="`grid-image-column__item-${i}`"
        class="col-md-4"
      >
        <AntiCard
          v-bind="item"
          :id="`grid-image-column__item-${i}`"
          :imgRatio="data.args.imgRatio"
          :title="item.title"
          :text="item.text"
          :variant="data.args.cardVariant"
          :class="`grid-image-column__item  ${anim(i + 3, 'revealBlockInUp')}`"
        />
      </div>
    </div>
  </section>
</template>

<style></style>
