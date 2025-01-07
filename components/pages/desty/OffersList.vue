<script lang="ts" setup>
import { LottieAnimation } from "lottie-web-vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { Swiper, SwiperSlide } from "swiper/vue"

import vector from "@/assets/lottie/vector-offer.json"

import { dataLayer, outletLink } from "~/utils/Utils"

const { data } = defineProps(["data"])

const route = useRoute()
const router = useRouter()

const animationData = ref(vector)

const [target, anim, targetIsVisble] = useScrollAnim()

const clickCard = (data: any) => {
  router.push(`/${outletLink(route.path)}/offers/${data.slug}`)

  dataLayer({
    event: "click_offer",
    content_title: data.title,
    content_section: "Go Page",
  })
}

const handleDatalayer = (data: any) => {
  dataLayer({
    event: "view_offer",
    content_title: data.title,
    content_section: "Go Page",
  })
}
</script>

<template>
  <section class="sc-home-offers py-main" ref="target">
    <LottieAnimation
      v-if="targetIsVisble"
      :animation-data="animationData"
      auto-play
      :speed="1"
      class="offers-vector"
    />
    <div class="container">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div class="overflow-hidden">
          <h2 :class="['desty-section-title', anim(1, 'slideInUp')]">
            Special Offers
          </h2>
        </div>
        <AntiButton
          variant="link"
          :class="[anim(2)]"
          :link="`/${outletLink(route.path)}/offers`"
        >
          View All
        </AntiButton>
      </div>
      <swiper
        :class="['offers-swiper', anim(3)]"
        :slides-per-view="1.75"
        :space-between="20"
      >
        <swiper-slide v-for="(item, i) in data" :key="i">
          <UtilsTrackVisibility :callback="() => handleDatalayer(item)">
            <AntiRatioImage
              :src="item.img"
              :class="['img-fluid offers-item', anim(4, 'revealBlockInUp')]"
              ratio="r-316-499"
              @click="clickCard(item)"
            />
          </UtilsTrackVisibility>
        </swiper-slide>
      </swiper>
    </div>
  </section>
</template>

<style></style>
