<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
// import { Swiper, SwiperSlide } from "swiper/vue"
// import { Autoplay } from "swiper/modules"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const [trigger, anim, targetIsVisble] = useScrollAnim()
</script>
<template>
  <section class="sc-about-entertainment-destination pt-main" ref="trigger">
    <div class="container">
      <h2 :class="['about-entertainment-destination__title']">
        <div class="overflow-hidden">
          <span :class="anim(1, 'slideInUp')">{{ data.titleLine1 }}</span>
        </div>
        <div class="overflow-hidden">
          <span :class="anim(2, 'slideInUp')">{{ data.titleLine2 }}</span>
        </div>
        <div class="overflow-hidden">
          <span :class="anim(3, 'slideInUp')">{{ data.titleLine3 }}</span>
        </div>
      </h2>
      <p :class="['mt-2 text-center', anim(4)]">
        NIGHTLIFE WONDERLAND OF UNMATCHED SCALE.
      </p>
      <!-- <Swiper
        :initial-slide="data.gallery.length / 2"
        class="about-swiper"
        :slides-per-view="1.25"
        :centered-slides="true"
        :space-between="20"
        :breakpoints="{
          '576': { slidesPerView: 1.85 },
          '768': { slidesPerView: 2.5 },
          '992': { slidesPerView: 3.25 },
          '1200': { slidesPerView: 4 },
        }"
        :modules="[Autoplay]"
        :loop="true"
        :autoplay="{
          delay: 1500,
          disableOnInteraction: false,
        }"
      >
        <SwiperSlide v-for="(item, i) in data.gallery" :key="i">
          <AntiRatioImage
            :ratio="i % 2 === 0 ? 'r-97-133' : 'r-1-1'"
            :src="item"
            :class="['img-fluid', anim(7, 'revealBlockInUp')]"
            alt="cover"
          />
        </SwiperSlide>
      </Swiper> -->
    </div>
  </section>
</template>

<style></style>
