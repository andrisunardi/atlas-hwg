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
  size?: "sm" | "lg" | ""
}
type Props = {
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
  revealEffect?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  variant: "basic",
  theme: "dark",
  imgHeight: "h-400px h-xs-500px h-md-600px",
  img: "/img/dummy/img_dummy.jpg",
  title: "Title",
  text: "Text",
  label: "Label",
  contentPosition: "middle-left",
  contentMaxWidth: "mw-md-500px",
})
const coverTheme = () => `cover-${props.theme}`
const bgOverlay = () => `bg-overlay-${props.imgOverlay}`
</script>
<template>
  <div
    :class="[
      'cover',
      `cover-${props.variant}`,
      coverTheme(),
      `${props.revealEffect ? 'with-reveal-effect' : ''}`,
      props.className,
    ]"
  >
    <div v-if="breadcrumb" class="breadcrumb-wrapper">
      <AntiBreadcrumb :path="props.breadcrumb" />
    </div>
    <div class="cover-bg-wrapper">
      <!-- Image responsive for MD Up -->
      <div :class="`cover-bg ${imgHeight} d-block d-md-none`">
        <div :class="`bg-overlay ${bgOverlay()}`"></div>
        <AntiVideo v-if="video" :videoSrc="props.video" />
        <AntiImage v-else :src="props.img" alt="img-cover-alt" />
      </div>
      <div :class="`cover-bg ${props.imgHeight} d-none d-md-block`">
        <div :class="`bg-overlay ${bgOverlay()}`"></div>
        <AntiVideo
          v-if="props.videoMd || props.video"
          :videoSrc="props.videoMd || props.video"
        />
        <AntiImage
          v-else
          :src="(props.imgMd && props.imgMd) || props.img"
          alt="img-cover-alt"
        />
      </div>
    </div>
    <div class="cover-body">
      <div
        :class="['container', props.containerClassName, props.contentPosition]"
      >
        <div :class="['cover-content', props.contentMaxWidth]">
          <p
            v-if="props.label"
            :class="[
              props.labelClassName,
              { 'overflow-hidden': props.revealEffect },
            ]"
          >
            <span v-if="props.revealEffect" class="d-block">{{ label }}</span>
            <span v-else class="d-block">
              {{ label }}
            </span>
          </p>
          <h1
            v-if="props.title && !titleLine1 && !titleLine2"
            :class="[
              props.titleClassName,
              { 'overflow-hidden': props.revealEffect },
              'cover-title',
            ]"
          >
            <span v-if="props.revealEffect" class="d-block">{{ title }}</span>
            {{ title }}
          </h1>
          <h1
            v-if="titleLine1 && titleLine2"
            :class="[
              props.titleClassName,
              { 'overflow-hidden': props.revealEffect },
              'cover-title',
            ]"
          >
            <div v-if="props.revealEffect" class="overflow-hidden mb-1">
              <span class="d-block">{{ props.titleLine1 }}</span>
            </div>
            <span v-else class="d-block">{{ props.titleLine1 }}</span>
            <div v-if="props.revealEffect" class="overflow-hidden">
              <span class="d-block">{{ props.titleLine2 }}</span>
            </div>
            <span v-else class="d-block">{{ props.titleLine2 }}</span>
            <div v-if="props.revealEffect" class="overflow-hidden">
              <span class="d-block">{{ props.titleLine3 }}</span>
            </div>
            <span v-else class="d-block">{{ props.titleLine3 }}</span>
          </h1>
          <div v-if="props.text" :class="[`cover-text ${props.textClassName}`]">
            <div v-if="props.revealEffect" class="overflow-hidden">
              <div v-html="props.text" />
            </div>
            <div v-else v-html="props.text" />
          </div>
          <div v-if="props.buttons" class="btn-group">
            <div v-for="(button, i) in buttons" :key="i">
              <div v-if="revealEffect" class="overflow-hidden">
                <AntiButton
                  :variant="button.variant || 'primary'"
                  :link="button.link.url"
                  :class="button.className || ''"
                  :size="button.size"
                >
                  {{ button.text }}
                </AntiButton>
              </div>
              <AntiButton
                v-else
                :variant="button.variant || 'primary'"
                :link="button.link.url"
                :class="button.className || ''"
                :size="button.size"
                :key="i"
              >
                {{ button.text }}
              </AntiButton>
            </div>
          </div>
          <slot></slot>
        </div>
      </div>
    </div>
    <!-- <div v-if="scrollHint" class="scroll-hint w-text">
      <Image :src="imgArrowDown" alt="Scroll hint" class="img-fluid" />
      <p>{{ scrollHintText }}</p>
    </div> -->
  </div>
</template>
