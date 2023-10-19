<script lang="ts" setup>
import { useScrollAnim } from "@/hooks/useScrollAnim"

import { Swiper, SwiperSlide } from "swiper/vue"
import "swiper/css"

const _controller = useHome()

const [target, anim] = useScrollAnim()

onMounted(() => {
  _controller.getFeatured()
})
</script>

<template>
  <section
    id="sc-super-club-events"
    class="sc-super-club-events sc-dark py-main"
    ref="target"
  >
    <div class="container">
      <div class="d-md-flex flex-column align-items-center mb-4">
        <div class="overflow-hidden">
          <h2 :class="['section-title text-white', anim(1, 'slideInUp')]">
            Upcoming Events
          </h2>
        </div>
        <AntiButton
          variant="link"
          :id="`btn-view-events`"
          size=""
          :class-name="['py-0', anim(2)]"
          link="https://reservation.atlasbeachfest.com/events?_gl=1*135bohl*_ga*MTIwNjk2MzEwOC4xNjg3NTEwNjUw*_ga_1HE4F95LJY*MTY4OTIzMzI4NS44LjEuMTY4OTIzNDAzNy4yOC4wLjA"
          target="_blank"
        >
          View All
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
        <swiper-slide v-for="(item, i) in _controller.events" :key="i">
          <AntiCard
            variant="boxless"
            :class-name="['card-events', anim(4, 'revealBlockInUp')]"
            :img="item.img"
            card-body-class-name="py-2"
            :title="item.title"
            title-class-name="text-uppercase text-secondary"
            :label="item.date"
            label-class-name="text-uppercase"
            img-ratio="r-1-1"
            :link="item.link"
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
