<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const [trigger, anim] = useScrollAnim()

const listData = data.args.data
</script>
<template>
  <section class="sc-privateevents-stories py-main" ref="trigger">
    <div class="container">
      <h2 :class="['section-title mb-4', anim(1)]">
        Their <br class="d-lg-none" />
        Stories
      </h2>
      <div class="row row-2">
        <div v-for="(item, i) in listData" class="col-6 col-lg-3">
          <AntiCard
            v-bind="item"
            :id="`stories__grid-image-column__item-${i}`"
            imgRatio="r-9-16 r-lg-2-3"
            :title="item.title"
            :text="item.text"
            variant="overlay"
            :class="`grid-image-column__item mb-3 ${
              item?.className || ''
            } ${anim(i + 3, 'revealBlockInUp')}`"
          >
            <div class="stories-detail">
              <img
                src="/img/common/img_gfx-quation.svg"
                class="img-fluid mb-3 img-quation"
                alt="quation"
              />
              <p>
                The most hype party I ever had! Atlas helped me so much to
                create the best party for my family private party. The food and
                service are all so satisfying!
              </p>
            </div>
          </AntiCard>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
