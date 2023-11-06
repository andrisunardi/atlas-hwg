<script lang="ts" setup>
import { useScrollAnim } from "@/hooks/useScrollAnim"

import { Swiper, SwiperSlide } from "swiper/vue"
import "swiper/css"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const [target, anim] = useScrollAnim()

const dataLayer = (data: object) => {
  window.dataLayer.push({
    event: "click_upcoming_event",
    content_title: data.title,
    content_date: data.label,
  })
}
</script>

<template>
  <section id="event" class="sc-home-events py-main" ref="target">
    <div class="container">
      <div class="d-md-flex flex-column align-items-center mb-4">
        <div class="overflow-hidden">
          <h2 :class="['section-title', anim(1, 'slideInUp')]">
            Upcoming Events
          </h2>
        </div>
        <AntiButton
          v-if="data.button"
          variant="link"
          :id="`btn-view-events`"
          size=""
          :class-name="['py-0', anim(2)]"
          :link="data.button.link"
          target="_blank"
        >
          {{ data.button.text }}
        </AntiButton>
      </div>
      <swiper
        class="events-swiper"
        :slides-per-view="1.25"
        :space-between="20"
        :breakpoints="{
          '576': { slidesPerView: 1.85 },
          '768': { slidesPerView: 2.5 },
          '992': { slidesPerView: 3.25 },
          '1200': { slidesPerView: 4 },
        }"
      >
        <swiper-slide v-for="(item, i) in data.events" :key="i">
          <AntiCard
            variant="boxless"
            :class-name="['card-events', anim(4, 'revealBlockInUp')]"
            :img="item.img"
            card-body-class-name="py-2"
            :title="item.title"
            title-class-name="text-uppercase text-secondary"
            :label="item.label"
            label-class-name="text-uppercase text-dark font-size-14px"
            img-ratio="r-1-1"
            :link="item.link"
            @click="dataLayer(item)"
          >
            <ul :class="['label-list', item.theme]">
              <li
                v-for="(item2, j) in item.label"
                :key="j"
                :class="['label-item', anim(20 + j * 2)]"
                :style="{ display: 'none' }"
              >
                {{ item2 }}
              </li>
            </ul>
          </AntiCard>
        </swiper-slide>
      </swiper>
    </div>
  </section>
</template>

<style>
.label-beachclub {
  background-color: white;
  color: #12c9d3;
}
</style>
