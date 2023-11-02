<script setup lang="ts">
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/vue"
import { ref } from "vue"

type ButtonProps = {
  variant?:
    | "primary"
    | "secondary"
    | "outline-primary"
    | "outline-secondary"
    | "info"
    | "outline-info"
    | "danger"
    | "outline-danger"
    | "success"
    | "outline-success"
    | "link"
  link: { url: string }
  className?: string
  text: string
}
type CoverProps = {
  variant?: "basic" | "responsive" | "fluid"
  theme?: "light" | "dark"
  breadcrumb?: string | string[] | Record<string, any>
  img?: any
  imgMd?: any
  imgHeight?: string
  imgOverlay?: any
  video?: any
  videoMd?: any
  label?: string
  labelClassName?: string
  title?: string
  titleLine1?: string
  titleLine2?: string
  titleLine3?: string
  titleClassName?: string
  text?: string
  textClassName?: string
  buttons?: ButtonProps[]
  contentMaxWidth?: string
  containerClassName?: string
  className?: string
  children?: string | string[] | Record<string, any>
  scrollHint?: boolean
  scrollHintLink?: string
  scrollHintText?: string
  revealEffect?: boolean
}
type Props = {
  data: CoverProps[]
  className?: string
  variant?:
    | "middle-right"
    | "middle-center"
    | "middle-left"
    | "bottom-right"
    | "bottom-center"
    | "bottom-right"
    | "bottom-left"
  showArrow: boolean
  theme?: "light" | "dark"
}
const props = withDefaults(defineProps<Props>(), {
  variant: "middle-left",
  showArrow: true,
  theme: "dark",
})
const coverVariant = () => {
  if (props.showArrow) {
    return `${props.variant}-arrow`
  }
  return props.variant
}
const swiperRef = ref()
const currentSlide = ref(0)

const onSlideChange = (slide: any) => {
  currentSlide.value = slide.realIndex
}
const setControlledSwiper = (swiper: any) => {
  swiperRef.value = swiper
}
const slideTo = (index: number) => {
  swiperRef.value.slideTo(index)
}
const slideToNextSlide = () => {
  swiperRef.value.slideNext()
}
const slideToPrevSlide = () => {
  swiperRef.value.slidePrev()
}
</script>
<template>
  <div
    :class="`carousel carousel-${coverVariant()} carousel-theme-${
      props.theme
    } ${props.className}`"
  >
    <swiper
      ref="swiperRef"
      :slidesPerView="1"
      :spaceBetween="0"
      :loop="props.data?.length > 1"
      @swiper="setControlledSwiper"
      @slide-change="onSlideChange"
      :modules="[Autoplay, Pagination, Navigation, EffectFade]"
      v-bind="props"
    >
      <SwiperSlide
        v-for="(item, i) in props.data"
        :key="'carousel_item-' + i"
        class="carousel__item"
      >
        <AntiCover
          :variant="item.variant"
          :breadcrumb="item.breadcrumb"
          :img="item.img"
          :imgMd="item.imgMd"
          :imgHeight="item.imgHeight"
          :imgOverlay="item.imgOverlay"
          :video="item.video"
          :videoMd="item.videoMd"
          :title="item.title"
          :titleLine1="item.titleLine1"
          :titleLine2="item.titleLine2"
          :titleLine3="item.titleLine3"
          :titleClassName="item.titleClassName"
          :text="item.text"
          :textClassName="item.textClassName"
          :label="item.label"
          :labelClassName="item.labelClassName"
          :buttons="item.buttons"
          :contentMaxWidth="item.contentMaxWidth"
          :containerClassName="item.containerClassName"
          :children="item.children"
          :scrollHint="item.scrollHint"
          :scrollHintLink="item.scrollHintLink"
          :scrollHintText="item.scrollHintText"
          :contentPosition="props.variant"
          :theme="props.theme"
          :reveal-effect="item.revealEffect"
        >
          <slot></slot>
        </AntiCover>
      </SwiperSlide>
      <template v-if="props.data?.length > 1">
        <div class="container container-pagination">
          <div class="carousel-pagination__wrapper">
            <div class="carousel-pagination">
              <div
                :class="`carousel-pagination__item ${
                  i === currentSlide ? 'active' : ''
                }`"
                :key="'carousel-pagination__item-' + i"
                v-for="(item, i) in data"
                role="button"
                aria-label="button"
                tabindex="0"
                @click="slideTo(i)"
              ></div>
            </div>
          </div>
          <div class="carousel-navigation">
            <div
              class="carousel-navigation__item left"
              role="button"
              aria-label="button"
              @click="slideToPrevSlide()"
              tabindex="0"
            >
              <i class="air ai-arrow-left"></i>
            </div>
            <div
              class="carousel-navigation__item right"
              role="button"
              aria-label="button"
              @click="slideToNextSlide()"
              tabindex="0"
            >
              <i class="air ai-arrow-right"></i>
            </div>
          </div>
        </div>
      </template>
    </swiper>
  </div>
</template>
