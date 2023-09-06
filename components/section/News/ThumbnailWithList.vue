<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

type Props = {
  sectionName: string
  data?: {
    title?: string
    buttonLabel?: string
    buttonLink?: string
    list: Array<any>
  }
}

const props = defineProps<Props>()

const [trigger, anim] = useScrollAnim()

const newsLabel = (date: string, category: string) =>
  date && category ? `${date} • ${category}` : ""
</script>
<template>
  <div
    :id="`news-thumbnail-with-list-${sectionName}`"
    class="sc-news-thumbnail-with-list"
    ref="trigger"
  >
    <div class="py-main container">
      <div class="news-head news-thumbnail-with-list__head">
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
      <div class="news-thumbnail-with-list__content">
        <div class="row">
          <div class="col-md-6 col-featured">
            <AntiCard
              :id="`${props.sectionName}__news-thumbnail-with-list__content-item-card-featured`"
              :link="props.data?.list[0]?.link"
              imgRatio="r-3-2"
              class="news-thumbnail-with-list__content-item-card-featured"
              titleClassName="text-truncate-threeline"
              :title="props.data?.list[0]?.title"
              :text="props.data?.list[0]?.text"
              :label="
                newsLabel(
                  props.data?.list[0]?.published_date,
                  props.data?.list[0]?.category
                )
              "
              variant="overlay"
            />
          </div>
          <div class="col-md-6 col-list">
            <div
              v-for="(item, i) in props.data?.list?.slice(1)"
              :key="`news-thumbnail-with-list__content-item-${i}`"
              :class="`news-thumbnail-with-list__content-item ${anim(
                i * 2 + 3,
                'fadeInDown'
              )}`"
            >
              <AntiCard
                :id="`${props.sectionName}__news-thumbnail-with-list__content-item-card-${i}`"
                colLeft="col-0"
                colRight="col-12"
                :img="undefined"
                class="news-thumbnail-with-list__content-item-card"
                titleClassName="text-truncate-threeline"
                :title="item.title"
                :text="item.text"
                :label="newsLabel(item.published_date, item.category)"
                variant="boxless"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
