<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

type Props = {
  sectionName: string
  data?: {
    title?: string
    text?: string
    buttonLabel?: string
    buttonLink?: string
    list: Array<any>
  }
}

const props = defineProps<Props>()

const [trigger, anim] = useScrollAnim()
</script>
<template>
  <div
    :id="`news-thumbnail-${sectionName}`"
    class="sc-news-thumbnail"
    ref="trigger"
  >
    <div class="py-main container">
      <div class="news-head news-thumbnail__head">
        <h2 :class="`${anim(1)} news-thumbnail__head-title`">
          {{ data?.title }}
        </h2>
        <div :class="`${anim(2)} news-thumbnail__head-text`">
          <p>{{ data?.text }}</p>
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
      <div className="news-thumbnail__content">
        <div class="row">
          <div
            v-for="(item, i) in props.data?.list?.slice(0, 3)"
            :key="`news-thumbnail__content-item-${i}`"
            :class="`col-md-4 ${anim(i * 2 + 3, 'fadeInDown')}`"
          >
            <nuxt-link
              :id="`${sectionName}__news-thumbnail__content-item-${i}`"
              class="news-thumbnail__content-item"
              :to="item.link"
            >
              <div class="content-item__wrapper">
                <div class="content-item__img">
                  <AntiRatioImage
                    :src="item.img"
                    ratio="r-1-1"
                    ratioClassName="w-100 h-100"
                    :alt="item.title"
                  />
                </div>
                <div class="content-item__outer">
                  <div className="content-item__inner">
                    <div className="content-top">
                      <div className="content-top__label">
                        <p className="content-top__label-date">
                          {{ item.published_date }}
                        </p>
                        <p className="content-top__label-category">
                          {{ item.category }}
                        </p>
                      </div>
                      <h4 className="content-top__title">{{ item.title }}</h4>
                    </div>
                    <div className="content-bottom">
                      <p className="content-botton__text">{{ item.text }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </nuxt-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
