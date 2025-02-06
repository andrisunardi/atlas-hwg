<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue"
import { Autoplay } from "swiper/modules"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="sc-contactus-instagram pt-main">
    <div class="container">
      <div class="instagram-header mb-3">
        <p class="font-weight-normal mb-0">FOLLOW OUR INSTAGRAM</p>
        <a :href="data.link" target="_blank">
          <h2 class="h1 instagram-username mb-0">{{ data.username }}</h2>
        </a>
      </div>
      <swiper
        :slides-per-view="1.15"
        :space-between="15"
        :modules="[Autoplay]"
        :loop="true"
        :autoplay="{
          delay: 2500,
          disableOnInteraction: false,
        }"
        :breakpoints="{
          // '576': { slidesPerView: 1.85 },
          '768': { slidesPerView: 2.5, spaceBetween: 5 },
          '992': { slidesPerView: 3.25, spaceBetween: 5 },
          '1200': { slidesPerView: 4, spaceBetween: 5 },
        }"
        class="instagram-slider"
      >
        <swiper-slide v-for="(item, i) in data.gallery" :key="i">
          <NuxtLink :href="item?.permalink" target="_blank">
            <AntiRatioImage
              ratio="r-1-1"
              :src="item?.reel"
              alt="instagram"
              :quality="100"
            />
          </NuxtLink>
        </swiper-slide>
      </swiper>
      <!-- <div class="row">
        <div v-for="(item, i) in instagramDummy" class="col-md-3" :key="i">
          <AntiRatioImage
            ratio="r-1-1"
            :src="item"
            alt="instagram"
            :quality="100"
          />
        </div>
      </div> -->
    </div>
  </section>
</template>
