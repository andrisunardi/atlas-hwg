<script lang="ts" setup>
import { LottieAnimation } from "lottie-web-vue"
import { useModal } from "vue-final-modal"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { Swiper, SwiperSlide } from "swiper/vue"
import "swiper/css"

// import ModalPromo from "@/components/global/modal-promo.vue"

import vector from "@/assets/lottie/vector-offer.json"

import { dataLayer, outletLink } from "~/utils/Utils"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const route = useRoute()
const router = useRouter()

const selectedData = ref(null)
const animationData = ref(vector)

const [target, anim, targetIsVisble] = useScrollAnim()

// const { open, close } = useModal({
//   component: ModalPromo,
//   attrs: computed(() => {
//     return {
//       img: selectedData?.value?.img,
//       title: selectedData?.value?.title,
//       date: selectedData?.value?.date,
//       place: selectedData?.value?.place,
//       price: selectedData?.value?.price,
//       numberPeople: selectedData?.value?.numberPeople,
//       description: selectedData?.value?.description,
//       tnc: selectedData?.value?.tnc,
//       button: {
//         label: selectedData?.value?.button?.label || "Book Now",
//         link:
//           selectedData?.value?.button?.link ||
//           `/${outletLink(route.path)}/contact-us`,
//       },
//       onConfirm() {
//         close()
//       },
//     }
//   }),
// })

const clickCard = (data: any) => {
  dataLayer({
    event: "click_offer",
    content_title: data.title,
  })

  // GADS
  dataLayer({
    event: "PageView_Offers_11011976309",
    conversion_label: "oG_-CNLon50YEPXY9YIp",
  })
  // meta
  dataLayer({
    event: "PageView_Offers_477594907087579",
    meta_event: "Pageview_Offer",
  })
  // tiktok
  dataLayer({
    event: "PageView_Offers_7246300868616716289",
    tiktok_trigger_event: "PageView",
  })

  router.push(`/${outletLink(route.path)}/offers/${data.slug}`)

  // const dataModal = {
  //   img: data.img,
  //   title: data.title,
  //   date: data.content.date,
  //   place: data.content.place,
  //   price: data.content.price,
  //   numberPeople: data.content.numberPeople,
  //   description: data.content.description,
  //   tnc: data.content.tnc,
  //   button: {
  //     label: data.button.label,
  //     link: data.button.link,
  //   },
  // }
  // selectedData.value = dataModal
  // open()
}

const handleDatalayer = (data: any) => {
  dataLayer({
    event: "view_offer",
    content_title: data.title,
  })
}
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
            {{ data.title }}
          </h2>
        </div>
        <!-- <div class="overflow-hidden">
          <p :class="anim(2, 'slideInUp')">
            Maximize your Atlas Beach Club Bali experience with exclusive
            special offers.
          </p>
        </div> -->
        <AntiButton
          variant="link-secondary"
          :class="[anim(2)]"
          :link="data.button.link"
        >
          {{ data.button.text }}
        </AntiButton>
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
        <swiper-slide v-for="(item, i) in data.list" :key="i">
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
