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

const [target, anim] = useScrollAnim()

const dataLayer = () => {
  window.dataLayer.push({
    event: "click_instagram",
  })
}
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
        @click="dataLayer()"
      >
        <NuxtImg
          loading="lazy"
          src="/img/social/img_social-instagram-btn.svg"
          alt="instagram"
          class="img-fluid"
        />
        <span> Instagram </span>
      </AntiButton>
    </div>
  </section>
</template>

<style></style>
