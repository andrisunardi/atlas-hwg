<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import { useWindowSize } from "@vueuse/core"
import { EffectCoverflow } from "swiper/modules"
import { SwiperSlide, Swiper } from "swiper/vue"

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
  text?: string
  iconRight?: string
  iconLeft?: string
  link: string
  className?: string
  size?: string
}

type ArgsProps = {
  sectionName: string
  title?: string
  text?: string
  cardPerView: number
  colLeft?: string
  colRight?: string
  showArrow?: boolean
  buttons?: ButtonProps
  data?: any
}

type Props = {
  type: "type-1" | "type-2" | "type-3"
  args: ArgsProps
}
// const defaultProps: Props = {}
const props = withDefaults(defineProps<Props>(), {
  type: "type-1",
  args: {
    title: "Lorem ipsum dolor",
    text: "",
    cardPerView: 4,
    colLeft: "col-12",
    colRight: "col-12",
    showArrow: true,
    buttons: {
      text: "Learn More",
      link: "#",
      variant: "link",
      className: "hover-underline",
    },
    data: [],
  },
})
const [trigger, anim] = useScrollAnim()
const { width } = useWindowSize()

const currentSlide = ref(0)
const swiperRef = ref()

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
const swiperConfig = () => {
  if (props.type === "type-3") {
    return {
      loop: true,
      coverflowEffect: {
        depth: 100,
        modifier: 1,
        rotate: 0,
        scale: 0.9,
        slideShadows: false,
        stretch: 0,
      },
      modules: [EffectCoverflow],
      effect: "coverflow",
    }
  } else {
    return {}
  }
}
</script>
<template>
  <div
    :id="`cardlist-${props.type}-${props.args.sectionName}`"
    :class="`sc-cardlist cardlist-${type}`"
    ref="trigger"
  >
    <div class="container">
      <div class="row">
        <div :class="[props.args.colLeft, 'cardlist-head']">
          <div>
            <h2
              v-if="props.type !== 'type-3'"
              :class="['cardlist-title', anim(1, 'fadeInUp')]"
            >
              {{ props.args.title }}
            </h2>
            <p
              v-if="props.args.text && props.type !== 'type-3'"
              :class="['cardlist-text', anim(2, 'fadeInUp')]"
            >
              {{ props.args.text }}
            </p>
            <AntiButton
              v-if="props.args.buttons"
              :id="`${props.args.sectionName}__button`"
              :link="props.args.buttons.link"
              :variant="props.args.buttons.variant"
              :iconRight="props.args.buttons.iconRight"
              :iconLeft="props.args.buttons.iconLeft"
              :class="[
                'mb-3',
                props.args.buttons.className,
                anim(3, 'fadeInUp'),
              ]"
            >
              {{ props.args.buttons.text }}
            </AntiButton>
          </div>
          <div v-if="width >= 768 && props.type !== 'type-3'" class="d-block">
            <div
              v-if="
                !(
                  props.args.data.length <
                  Math.floor(props.args.cardPerView || 0)
                ) && props.args.showArrow
              "
              class="custom-swiper-navigation"
            >
              <div
                class="custom-swiper-navigation__item left"
                :class="{
                  'custom-swiper-navigation__item--disabled':
                    currentSlide === 0,
                }"
                role="button"
                aria-label="button"
                tabindex="0"
                @click="slideToPrevSlide"
              >
                <i class="ail ai-arrow-left" />
              </div>
              <div
                class="custom-swiper-navigation__item right"
                :class="{
                  'custom-swiper-navigation__item--disabled':
                    currentSlide ===
                    props.args.data.length - Math.floor(props.args.cardPerView),
                }"
                role="button"
                aria-label="button"
                tabindex="0"
                @click="slideToNextSlide"
              >
                <i class="air ai-arrow-right" />
              </div>
            </div>
          </div>
        </div>
        <div :class="[props.args.colRight, 'cardlist-body']">
          <div v-if="props.type === 'type-3'">
            <h2 :class="['cardlist-title', anim(1, 'fadeInUp')]">
              {{ props.args.title }}
            </h2>
            <p
              v-if="props.args.text"
              :class="['cardlist-text', anim(2, 'fadeInUp')]"
            >
              {{ props.args.text }}
            </p>
            <div
              v-if="
                !(
                  props.args.data.length <
                  Math.floor(props.args.cardPerView || 0)
                ) && props.args.showArrow
              "
              class="custom-swiper-navigation"
            >
              <div
                class="custom-swiper-navigation__item left"
                :class="{
                  'custom-swiper-navigation__item--disabled':
                    currentSlide === 0,
                }"
                role="button"
                aria-label="button"
                tabindex="0"
                @click="slideToPrevSlide"
              >
                <i class="ail ai-arrow-left" />
              </div>
              <div
                class="custom-swiper-navigation__item right"
                :class="{
                  'custom-swiper-navigation__item--disabled':
                    currentSlide ===
                    props.args.data.length - Math.floor(props.args.cardPerView),
                }"
                role="button"
                aria-label="button"
                tabindex="0"
                @click="slideToNextSlide"
              >
                <i class="air ai-arrow-right" />
              </div>
            </div>
          </div>
          <AntiSwiper
            :swiperRef="swiperRef"
            :navigation="false"
            :breakpoints="{
              '200': { slidesPerView: 1.25 },
              '768': { slidesPerView: props.args.cardPerView },
            }"
            :onSlideChange="onSlideChange"
            :onSwiper="setControlledSwiper"
            v-bind="swiperConfig()"
          >
            <SwiperSlide v-for="(item, i) in props.args.data">
              <AntiCard
                :id="`${props.args.sectionName}__card-item`"
                :className="[
                  `cardlist-${props.type}-${props.args.sectionName}`,
                ]"
                variant="boxless"
                imgRatio="r-3-4"
                :title="item.title"
                v-bind="item"
              >
                {{ item.children }}
              </AntiCard>
            </SwiperSlide>
          </AntiSwiper>
          <!-- <AntiPageIndicator
            variant="number-line"
            :length="4"
            :active-page="currentSlide"
            :set-active-page="onSlideChange"
          /> -->
        </div>
      </div>
    </div>
  </div>
</template>
