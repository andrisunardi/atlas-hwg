<template>
  <swiper
    :modules="modules"
    :loop="loop"
    :effect="effect"
    :pagination="pagination"
    :slides-per-view="slidesPerView"
    :space-between="spaceBetween"
    :navigation="navigation"
    :breakpoints="breakpoints"
    :class="['slider-swiper', className]"
    @before-init="onBeforeInit"
    @swiper="onSwiper"
    @slideChange="onSlideChange"
    :autoplay="autoplay"
    :allow-touch-move="allowTouchMove"
    ref="swiperRef"
  >
    <slot></slot>
  </swiper>
</template>

<script setup lang="ts">
import { Swiper } from "swiper/vue"
import { onBeforeUpdate, ref } from "vue"

const props = defineProps({
  modules: {
    type: Array,
    default: undefined,
  },
  loop: Boolean,
  className: String,
  slidesPerView: {
    type: Number,
    default: 1.6,
  },
  spaceBetween: {
    type: Number,
    default: 15,
  },
  navigation: {
    type: [Boolean, Object],
    default: false,
  },
  breakpoints: {
    type: Object,
    default: () => ({
      640: {
        slidesPerView: 1.6,
        spaceBetween: 15,
      },
      768: {
        slidesPerView: 3.2,
        spaceBetween: 15,
      },
      1024: {
        slidesPerView: 4.1,
        spaceBetween: 15,
      },
    }),
  },
  swiperRef: Object,
  pagination: Boolean,
  allowTouchMove: {
    type: Boolean,
    default: true,
  },
  onBeforeInit: Function,
  onSwiper: Function,
  onSlideChange: Function,
  autoplay: [Boolean, Object],
  effect: {
    type: String,
    validator: (value: string) =>
      [
        "slide",
        "fade",
        "cube",
        "coverflow",
        "flip",
        "creative",
        "cards",
      ].includes(value),
  },
})

// const swiperRef = ref()
const swiperInstance = ref()

const onBeforeInit = (swiper: any) => {
  swiperInstance.value = swiper
  if (props.onBeforeInit) props.onBeforeInit(swiper)
}

const onSwiper = () => {
  if (props.onSwiper) props.onSwiper(swiperInstance.value)
}

const onSlideChange = () => {
  if (props.onSlideChange) props.onSlideChange(swiperInstance.value)
}

// Reactive effect to update swiper instance when swiperRef changes
// onBeforeUpdate(() => {
//   swiperRef.value = swiperInstance.value
// })
</script>

<style scoped>
/* Add any necessary component styles here */
</style>
