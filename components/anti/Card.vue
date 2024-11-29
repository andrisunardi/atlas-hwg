<script lang="ts" setup>
type Props = {
  variant?: string
  colLeft?: string
  colRight?: string
  label?: string
  labelClassName?: string | string[]
  title?: string
  titleClassName?: string | string[]
  text?: string
  textClassName?: string | string[]
  icon?: string
  cardIconClassName?: string | string[]
  iconWidth?: string
  img: string
  imgHeight?: string
  imgRatio?: string
  imgAlt?: string
  imgOverlay?: string
  link?: string
  target?: string
  cardBgClassName?: string
  cardBodyClassName?: string
  className?: string | string[]
  id?: string
  onClick?: () => void
  forwardRef?: string
  content?: any
  customHeading?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: "basic",
  colLeft: "col-12",
  colRight: "col-12",
  imgRatio: "r-16-9",
  img: "/img/bg_default.jpg",
  imgAlt: "card-img",
})

const cardVariant = computed(() => {
  if (props.variant !== "") {
    return `card-${props.variant}`
  }
  return ""
})

const HeadingCover = props.customHeading || "h3"
</script>

<template>
  <nuxt-link
    :to="props.link"
    :target="props.target"
    :id="props.id"
    :class="['card', cardVariant, props.className]"
    :ref="props.forwardRef"
    @click="onClick"
  >
    <div class="row row-0">
      <div v-if="props.icon || props.img" :class="[`col-bg`, props.colLeft]">
        <div v-if="icon" :class="['card-icon', props.cardIconClassName]">
          <AntiImage
            :src="props.icon || ''"
            :class="['img-fluid', 'card-icon-img', props.iconWidth]"
            :alt="props.title || 'Icon'"
          />
        </div>
        <div v-if="props.img" :class="['card-bg', props.cardBgClassName]">
          <div :class="['card-bg-img', props.imgHeight]">
            <div :class="['bg-overlay', `bg-overlay-${props.imgOverlay}`]" />
            <AntiRatioImage
              :src="props.img"
              :ratio="props.imgRatio"
              :alt="props.imgAlt"
            />
          </div>
        </div>
      </div>
      <div :class="['col-body', props.colRight]">
        <div :class="['card-body', props.cardBodyClassName]">
          <h4 v-if="props.label" :class="['card-label', props.labelClassName]">
            {{ props.label }}
          </h4>
          <HeadingCover
            v-if="title"
            :class="['h4 card-title', props.titleClassName]"
          >
            {{ props.title }}
          </HeadingCover>
          <p v-if="text" :class="['card-text', props.textClassName]">
            {{ props.text }}
          </p>
          <slot></slot>
        </div>
      </div>
    </div>
  </nuxt-link>
</template>

<style scoped>
/* Add your component-specific styles here */
</style>
