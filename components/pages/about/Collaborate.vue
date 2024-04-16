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
      <div v-if="data?.args?.label" class="overflow-hidden mb-2">
        <p :class="['text-muted text-uppercase mb-0', anim(1, 'slideInUp')]">
          {{ data?.args?.label }}
        </p>
      </div>
      <div v-if="data?.args?.title" class="overflow-hidden mb-2">
        <h2 :class="['collaborate-title mb-0', anim(2, 'slideInUp')]">
          {{ data?.args?.title }}
        </h2>
      </div>
      <div v-if="data?.args?.text" class="overflow-hidden mb-2">
        <p :class="['text-muted mb-0', anim(3, 'slideInUp')]">
          {{ data?.args?.text }}
        </p>
      </div>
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
          titleClassName="text-uppercase"
          :text="item.text"
          textClassName="text-white"
          imgOverlay="10"
          :variant="data.args.cardVariant"
          :class="`grid-image-column__item  ${anim(i + 3, 'revealBlockInUp')}`"
        >
          <AntiButton
            v-if="item.button"
            variant="link-alt"
            :link="item.button.link"
          >
            {{ item.button.text }}
          </AntiButton>
        </AntiCard>
      </div>
    </div>
  </section>
</template>

<style></style>
