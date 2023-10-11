<script lang="ts" setup>
import { LottieAnimation } from "lottie-web-vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { Swiper, SwiperSlide } from "swiper/vue"
import "swiper/css"

import vector from "@/assets/lottie/vector-offer.json"

const animationData = ref(vector)
const data = ref([
  "/img/home/img_home-offer.jpg",
  "/img/home/img_home-offer-2.jpg",
  "/img/home/img_home-offer-3.jpg",
  "/img/home/img_home-offer-4.jpg",
])

const [target, anim, targetIsVisble] = useScrollAnim()
</script>

<template>
  <section class="sc-home-offers py-main" ref="target">
    <!-- <AntiImage
      src="/img/home/img_home-vector.png"
      class="img-fluid offers-vector"
      width="250px"
    /> -->
    <LottieAnimation
      v-if="targetIsVisble"
      :animation-data="animationData"
      :auto-play="true"
      :speed="1"
      class="offers-vector"
    />
    <div class="container">
      <div class="d-md-flex flex-column align-items-center mb-4">
        <div class="overflow-hidden">
          <h2 :class="['section-title', anim(1, 'slideInUp')]">
            Special Offers
          </h2>
        </div>
        <div class="overflow-hidden">
          <p :class="anim(2, 'slideInUp')">
            Maximize your Atlas Beach Club Bali experience with exclusive
            special offers.
          </p>
        </div>
        <!-- <AntiButton
          variant="link"
          :class="[anim(2)]"
          link="https://atlasbeachfest.com/party-and-stay/"
        >
          View All
        </AntiButton> -->
      </div>
      <swiper
        :class="['offers-swiper', anim(3)]"
        :slides-per-view="1.15"
        :space-between="20"
        :breakpoints="{
          '576': { slidesPerView: 1.85 },
          '768': { slidesPerView: 2.5 },
          '992': { slidesPerView: 3.25 },
          '1200': { slidesPerView: 4 },
        }"
      >
        <swiper-slide v-for="(item, i) in data" :key="i">
          <AntiRatioImage
            :src="item"
            :class="['img-fluid offers-item', anim(4, 'revealBlockInUp')]"
            ratio="r-316-499"
          />
        </swiper-slide>
      </swiper>
    </div>
  </section>
</template>

<style></style>
