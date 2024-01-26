<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import { useWindowSize } from "@vueuse/core"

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

type CardProps = {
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
  viewDataLayer?: () => void
  forwardRef?: string
  content: any
}
type Props = {
  sectionName: string
  type: "two-column" | "three-column" | "four-column"
  title?: string
  text?: string
  titleClassName: string
  textClassName: string
  imgRatio: string
  data?: CardProps[]
  cardVariant?: "basic" | "overlay" | "boxless"
  firstCardLarge?: Boolean
  fullWidth?: boolean
  buttons?: ButtonProps
  onClick: any
  viewDataLayer: any
}
const props = withDefaults(defineProps<Props>(), {
  title: "Title",
  text: "Description for this section",
  imgRatio: "r-16-9",
  cardVariant: "boxless",
  fullWidth: false,
})
const colMapper = (colType: string) => {
  switch (colType) {
    case "two-column":
      return "col-lg-6"
    case "three-column":
      return "col-lg-4"
    case "four-column":
      return "col-lg-3"
    default:
      return "col"
  }
}
const { width } = useWindowSize()
const [trigger, anim] = useScrollAnim("fadeInUp")
</script>
<template>
  <div
    :id="`grid-image-column-${props.type}-${props.sectionName}`"
    :class="`sc-grid-image-column ${props.type}`"
    ref="trigger"
  >
    <div class="py-3">
      <div class="container">
        <div class="grid-image-column__heading">
          <h1 :class="`title ${titleClassName} ${anim(1)}`">{{ title }}</h1>
          <p :class="`description ${textClassName} ${anim(2)}`">{{ text }}</p>
          <AntiButton
            v-if="props.buttons"
            :id="`${props.sectionName}__button`"
            :link="props.buttons.link"
            :variant="props.buttons.variant"
            :iconRight="props.buttons.iconRight"
            :iconLeft="props.buttons.iconLeft"
            :class="['mb-3', props.buttons.className, anim(3, 'fadeInUp')]"
          >
            {{ props.buttons.text }}
          </AntiButton>
        </div>
        <div
          :class="`row grid-image-column__row mt-4 ${
            props.fullWidth ? 'row-0' : ''
          }`"
        >
          <div
            v-for="(item, i) in props.data"
            :key="`grid-image-column__item-${i}-${item.title}`"
            :class="`${colMapper(props.type)} ${
              firstCardLarge && i === 0 ? 'col-lg-6' : 'col-12 col-lg-3'
            }`"
          >
            <UtilsTrackVisibility :callback="() => viewDataLayer()">
              <AntiCard
                v-bind="item"
                :id="`${props.sectionName}__grid-image-column__item-${i}`"
                :imgRatio="
                  firstCardLarge && i === 0 && width > 576
                    ? 'r-126-61'
                    : imgRatio
                "
                :title="item.title"
                :text="item.text"
                :variant="props.cardVariant"
                :class="`grid-image-column__item mb-3 ${
                  item?.className || ''
                } ${anim(i + 3, 'revealBlockInUp')}`"
                :onClick="() => props.onClick(item)"
              />
            </UtilsTrackVisibility>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
