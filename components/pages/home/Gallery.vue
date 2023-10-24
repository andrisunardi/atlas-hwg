<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

import { Swiper, SwiperSlide } from "swiper/vue"
import { Autoplay } from "swiper/modules"

import "swiper/css"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

// const data = reactive([
//   "/img/home/gallery/img_home-gallery-1.jpg",
//   "/img/home/gallery/img_home-gallery-2.jpg",
//   "/img/home/gallery/img_home-gallery-3.jpg",
//   "/img/home/gallery/img_home-gallery-4.jpg",
//   "/img/home/gallery/img_home-gallery-1.jpg",
//   "/img/home/gallery/img_home-gallery-2.jpg",
//   "/img/home/gallery/img_home-gallery-3.jpg",
//   "/img/home/gallery/img_home-gallery-4.jpg",
// ])

const [target, anim] = useScrollAnim()
</script>

<template>
  <section class="sc-home-gallery" ref="target">
    <swiper
      :class="['rsvp-swiper', anim(1)]"
      :slides-per-view="1"
      :space-between="0"
      :modules="[Autoplay]"
      :loop="true"
      :autoplay="{
        delay: 2500,
        disableOnInteraction: false,
      }"
      :breakpoints="{
        // '576': { slidesPerView: 1.85 },
        // '768': { slidesPerView: 2.5 },
        '992': { slidesPerView: 3.25, spaceBetween: 5 },
        '1200': { slidesPerView: 4, spaceBetween: 5 },
      }"
    >
      <swiper-slide v-for="(item, i) in data.gallery" :key="i">
        <AntiRatioImage :src="item" :class="['img-fluid']" ratio="r-9-16" />
      </swiper-slide>
    </swiper>
    <div class="gallery-text-wrapper">
      <div class="container">
        <h2 :class="['gallery-text', anim(3)]">{{ data.title1 }}</h2>
        <h2 :class="['gallery-text', anim(5)]">{{ data.title2 }}</h2>
        <p :class="['gallery-desc', anim(7)]">
          {{ data.text }}
        </p>
      </div>
      <AntiButton
        variant="primary"
        :class="[anim(9), 'button-gallery']"
        :link="data.url"
        target="_blank"
      >
        <span>
          <img
            src="/img/social/img_social-instagram-btn.svg"
            alt="instagram"
            class="img-fluid"
          />
        </span>
        Instagram
      </AntiButton>
    </div>
  </section>
</template>

<style></style>
