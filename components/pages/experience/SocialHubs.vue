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
  <section class="sc-about-collaborate" ref="trigger">
    <div class="container pb-3">
      <p :class="['text-muted text-uppercase ', anim(1)]">
        {{ data?.args?.label }}
      </p>
      <h2 :class="['collaborate-title mb-3', anim(2)]">
        {{ data?.args?.title }}
      </h2>
      <p :class="['text-muted mw-md-700px', anim(3)]">
        {{ data?.args?.text }}
      </p>
    </div>
    <div class="row row-0">
      <div
        v-for="(item, i) in data.args.data"
        :key="`grid-image-column__item-${i}`"
        class="col-md-6"
      >
        <AntiCard
          v-bind="item"
          :id="`grid-image-column__item-${i}`"
          :imgRatio="data.args.imgRatio"
          :title="item.title"
          titleClassName="h1"
          :text="item.text"
          textClassName="text-white"
          imgOverlay="10"
          :variant="data.args.cardVariant"
          :class="`grid-image-column__item  ${anim(i + 3, 'revealBlockInUp')}`"
        >
          <AntiButton variant="link-alt"> Inquiry </AntiButton>
        </AntiCard>
      </div>
    </div>
  </section>
</template>

<style></style>
