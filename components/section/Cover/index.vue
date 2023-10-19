<script setup lang="ts">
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
type CarouselProps = {
  data: CoverProps[]
  className?: string
  sectionName: string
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
type Props = {
  type: "fullscreen" | "half-and-half" | "peeking-big-image"
  args: CarouselProps
}
const props = defineProps<Props>()
</script>
<template>
  <div
    :id="`cover-${props.type}-${props.args.sectionName}`"
    :class="`sc-cover-${props.type}`"
  >
    <div v-if="props.type === 'fullscreen'">
      <SectionCoverFullscreen v-bind="props.args">
        <slot></slot>
      </SectionCoverFullscreen>
    </div>
  </div>
</template>
