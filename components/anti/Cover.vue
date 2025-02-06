<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

type Props = {
  variant?: "basic" | "responsive" | "fluid"
  theme?: "light" | "dark" | "test"
  breadcrumb?: string | string[] | Record<string, any>
  img?: any
  imgMd?: any
  imgHeight?: string
  imgOverlay?: any
  video?: any
  videoType?: any
  videoMd?: any
  label?: string
  labelClassName?: string
  title?: string
  logo?: string
  titleLine1?: string
  titleLine2?: string
  titleLine3?: string
  titleClassName?: string
  text?: string
  textClassName?: string
  buttons?: ButtonProps[]
  contentMaxWidth?: string
  contentPosition?:
    | "middle-right"
    | "middle-center"
    | "middle-left"
    | "bottom-right"
    | "bottom-center"
    | "bottom-right"
    | "bottom-left"
  containerClassName?: string
  className?: string
  children?: string | string[] | Record<string, any>
  scrollHint?: boolean
  scrollHintLink?: string
  scrollHintText?: string
  customHeading?: string
}
const props = withDefaults(defineProps<Props>(), {
  variant: "basic",
  theme: "dark",
  imgHeight: "h-400px h-xs-500px h-md-600px",
  img: "/img/dummy/img_dummy.jpg",
  imgMd: "",
  title: "",
  text: "",
  label: "",
  contentPosition: "middle-left",
  contentMaxWidth: "mw-md-550px",
})
const coverTheme = () => `cover-${props.theme}`
const bgOverlay = () => `bg-overlay-${props.imgOverlay}`

const [target, anim, targetIsVisible] = useScrollAnim()

const dataLayer = (data: object) => {
  window.dataLayer?.push(data)
}

const HeadingCover = props.customHeading || "h2"
</script>
<template>
  <div
    :class="['cover', `cover-${props.variant}`, coverTheme(), props.className]"
    ref="target"
  >
    <div v-if="breadcrumb" class="breadcrumb-wrapper">
      <AntiBreadcrumb :path="props.breadcrumb" homePathDefault="/beach-club" />
    </div>
    <div :class="['cover-bg-wrapper', anim(1)]">
      <!-- Image responsive for MD Up -->
      <div
        v-if="!video"
        :class="`cover-bg ${anim(
          2,
          'zoomInSm'
        )} ${imgHeight} d-block d-md-none`"
      >
        <div :class="`bg-overlay ${bgOverlay()}`"></div>
        <AntiImage :src="props.img" alt="img-cover-alt" />
      </div>
      <div
        v-if="!video"
        :class="`cover-bg ${anim(2, 'zoomInSm')} ${
          props.imgHeight
        } d-none d-md-block`"
      >
        <div :class="`bg-overlay ${bgOverlay()}`"></div>
        <AntiImage
          :src="props.imgMd ? props.imgMd : props.img"
          alt="img-cover-alt"
        />
      </div>
      <div
        v-if="video"
        :class="`cover-bg ${anim(2, 'zoomInSm')} ${props.imgHeight}`"
      >
        <div :class="`bg-overlay ${bgOverlay()}`"></div>
        <AntiVideo
          v-if="video && targetIsVisible"
          :videoSrc="props.video"
          :poster="props.img"
          :videoType="props.videoType"
        />
      </div>
    </div>
    <div class="cover-body">
      <div
        :class="['container', props.containerClassName, props.contentPosition]"
      >
        <div :class="['cover-content', props.contentMaxWidth]">
          <div class="overflow-hidden">
            <h3
              v-if="props.label"
              :class="[
                props.labelClassName,
                'font-size-16px font-weight-normal overflow-hidden',
                anim(4, 'slideInUp'),
              ]"
            >
              <span class="d-block">{{ label }}</span>
            </h3>
          </div>
          <HeadingCover
            v-if="props.title && !titleLine1 && !titleLine2"
            :class="[props.titleClassName, 'overflow-hidden', 'cover-title']"
          >
            <span :class="['d-block', anim(5, 'slideInUp')]" v-html="title" />
          </HeadingCover>
          <div v-if="props.logo" class="overflow-hidden mb-4">
            <NuxtImg
              :src="props.logo"
              :class="['cover-logo', anim(6, 'slideInUp')]"
              alt="Logo"
            />
          </div>
          <h2
            v-if="titleLine1"
            :class="[props.titleClassName, 'cover-title overflow-hidden']"
          >
            <div class="overflow-hidden mb-1">
              <span :class="['d-block', anim(6, 'slideInUp')]">{{
                props.titleLine1
              }}</span>
            </div>
            <div class="overflow-hidden">
              <span :class="['d-block', anim(7, 'slideInUp')]">{{
                props.titleLine2
              }}</span>
            </div>
            <div class="overflow-hidden">
              <span :class="['d-block', anim(8, 'slideInUp')]">
                {{ props.titleLine3 }}
              </span>
            </div>
          </h2>
          <div v-if="props.text" :class="[`cover-text ${props.textClassName}`]">
            <div class="overflow-hidden">
              <div :class="`${anim(9, 'slideInUp')}`" v-html="props.text" />
            </div>
          </div>
          <div v-if="props.buttons" class="btn-group">
            <div v-for="(button, i) in buttons" :key="i">
              <div
                :class="[
                  'overflow-hidden',
                  button.variant === 'link-alt' ? 'pr-5' : '',
                ]"
              >
                <AntiButton
                  :variant="button.variant || 'primary'"
                  :link="button.link.url"
                  :target="button.link.target"
                  :class="[button.className, anim(10, 'slideInUp')] || ''"
                  :size="button.size"
                  @click="
                    () => {
                      button.click && button.click()
                      button.dataLayer && dataLayer(button.dataLayer)
                    }
                  "
                >
                  {{ button.text }}
                </AntiButton>
              </div>
            </div>
          </div>
          <slot></slot>
        </div>
      </div>
    </div>
  </div>
</template>
