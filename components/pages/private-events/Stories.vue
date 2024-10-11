<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const [trigger, anim] = useScrollAnim()
</script>
<template>
  <section class="sc-privateevents-stories py-main" ref="trigger">
    <div class="container">
      <h2 :class="['section-title mb-4', anim(1)]">
        Their <br class="d-lg-none" />
        Stories
      </h2>
      <div class="row row-2">
        <div v-for="(item, i) in data.args.data" class="col-6 col-lg-3">
          <AntiCard
            v-bind="item"
            :id="`stories__grid-image-column__item-${i}`"
            imgRatio="r-9-16 r-lg-2-3"
            :title="item.title"
            text=""
            variant="overlay"
            :class="`grid-image-column__item mb-3 ${
              item?.className || ''
            } ${anim(i + 3, 'revealBlockInUp')}`"
          >
            <div class="stories-detail">
              <NuxtImg
                loading="lazy"
                src="/img/common/img_gfx-quation.svg"
                class="img-fluid mb-3 img-quation"
                alt="quation"
              />
              <p>
                {{ item.text }}
              </p>
            </div>
            <AntiButton
              variant="link"
              className="position-relative"
              :link="item.url"
              target="_blank"
            >
              <p class="card-text mb-0">{{ item.username }}</p>
            </AntiButton>
          </AntiCard>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
