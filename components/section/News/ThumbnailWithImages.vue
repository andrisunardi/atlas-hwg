<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

type Props = {
  sectionName: string
  data?: {
    title?: string
    buttonLabel?: string
    buttonLink?: string
    list?: Array<any>
  }
  imgRatio?: string
}

const props = withDefaults(defineProps<Props>(), {
  imgRatio: "r-16-9",
})
const [trigger, anim] = useScrollAnim()

const newsLabel = (date: string, category: string) =>
  date && category ? `${date} • ${category}` : ""
</script>
<template>
  <div
    :id="`news-thumbnail-with-images-${props.sectionName}`"
    :class="`sc-news-thumbnail-with-images`"
    ref="trigger"
  >
    <div class="py-main container">
      <div class="news-head news-thumbnail-with-images__head">
        <h2 :class="anim(1)">{{ props.data?.title }}</h2>
        <div :class="anim(2)">
          <AntiButton
            :id="`${props.sectionName}__button`"
            variant="link"
            class="hover-underline"
            :link="props.data?.buttonLink"
          >
            {{ props.data?.buttonLabel }}
          </AntiButton>
        </div>
      </div>
      <div class="news-thumbnail-with-images__content">
        <div class="row">
          <div
            v-for="(item, i) in props.data?.list?.slice(0, 4)"
            :key="`news-thumbnail-with-images__content-item-${i}`"
            :class="`news-thumbnail-with-images__content-item col-md-3 ${anim(
              i * 2 + 3,
              'fadeInDown'
            )}`"
          >
            <AntiCard
              :id="`${props.sectionName}__news-thumbnail-with-images__content-item-card-${i}`"
              :img="item.img"
              :title="item.title"
              :text="item.text"
              :label="newsLabel(item.published_date, item.category)"
              :imgRatio="props.imgRatio"
              class="news-thumbnail-with-images__content-item-card"
              titleClassName="text-truncate-threeline"
              variant="boxless"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
