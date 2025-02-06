<script setup lang="ts">
type CoverProps = {
  variant?: "basic" | "responsive" | "fluid"
  theme?: "light" | "dark"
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

const props = defineProps<Props>()
</script>
<template>
  <div class="sc-cover-fullscreen">
    <AntiCarousel v-bind="props">
      <slot></slot>
    </AntiCarousel>
  </div>
</template>
