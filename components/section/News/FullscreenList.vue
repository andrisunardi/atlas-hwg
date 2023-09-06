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
}

const props = defineProps<Props>()

const [trigger, anim] = useScrollAnim()
</script>

<template>
  <div
    :id="`news-fullscreen-list-${sectionName}`"
    :class="`sc-news-fullscreen-list`"
    ref="trigger"
  >
    <div class="py-main">
      <div class="news-fullscreen-list__head container">
        <h2 :class="anim(1)">{{ data?.title }}</h2>
        <div :class="anim(2)">
          <AntiButton
            :id="`${sectionName}__button`"
            variant="link"
            class="hover-underline"
            :link="data?.buttonLink"
          >
            {{ data?.buttonLabel }}
          </AntiButton>
        </div>
      </div>
      <div class="news-fullscreen-list__content">
        <div
          v-for="(item, i) in data?.list"
          :key="`news-fullscreen-list__content-item-${i}`"
          :class="`news-fullscreen-list__content-item ${anim(
            i * 2 + 3,
            'fadeInDown'
          )}`"
        >
          <div class="container">
            <AntiCard
              :id="`${sectionName}__news-fullscreen-list__content-item-card-${i}`"
              :img="item.img"
              :title="item.title"
              :text="item.text"
              :label="item.label"
              imgRatio="r-16-9"
              colLeft="col-md-3"
              colRight="col-md-9 pl-md-3"
              class="news-fullscreen-list__content-item-card"
              variant="boxless"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
