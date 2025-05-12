<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue"
import { Navigation } from "swiper/modules"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { dataLayer } from "@/utils/Utils"

import { useWindowSize } from "@vueuse/core"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const route = useRoute()
const pathname = route.path

const segments = pathname.split("/")
const basePath = segments.slice(0, 2).join("/")

const { width } = useWindowSize()
const [target, anim] = useScrollAnim()
const activeSlide = ref(0)

const handledatalayer = (data: any) => {
  dataLayer({
    event: "view_menu",
    content_title: data.name,
  })
}

const clickCard = (data: any) => {
  dataLayer({
    event: "click_menu",
    content_title: data.name,
  })
}

const handleVideoHover = (id: string) => {
  const vid = document.getElementById(id)
  if (vid && width.value >= 768) vid.play()
}

const handleVideoUnhover = (id: string) => {
  const vid = document.getElementById(id)

  if (vid && width.value >= 768) vid.pause()
}

const onSlideChange = (swiperData: any) => {
  const activeIndex = swiperData.activeIndex || 0
  const newVidId = document.getElementById(`menu-video-${activeIndex}`)

  setTimeout(() => {
    data.list.forEach((_, i) => {
      const getEachVidId = document.getElementById(`menu-video-${i}`)
      getEachVidId.pause()
    })

    activeSlide.value = activeIndex
    newVidId.play()
  }, 500)
}

onMounted(() => {
  if (width.value < 768) {
    const vid = document.getElementById(`menu-video-0`)

    if (vid) vid.play()
  }
})
</script>

<template>
  <section class="sc-home-menu py-main" ref="target">
    <NuxtImg
      loading="lazy"
      src="/img/home/menu/img_menu-left-asset.svg"
      class="img-fluid menu-asset"
      alt="asset"
    />
    <div class="container">
      <h2 :class="['section-title text-center mb-3', anim(1)]">Menu</h2>
      <div v-if="data.button" class="d-flex justify-content-center mb-4">
        <AntiButton
          variant="link"
          :id="`btn-view-events`"
          size=""
          :class-name="['py-0', anim(2)]"
          :link="`/menu/${data.button.link}`"
        >
          {{ data.button.title }}
        </AntiButton>
      </div>
      <swiper
        @slideChange="onSlideChange"
        class="swiper-menu"
        :slides-per-view="1.15"
        :space-between="20"
        :navigation="true"
        :breakpoints="{
          '576': { slidesPerView: 1.85 },
          '768': { slidesPerView: 2.05 },
          '992': { slidesPerView: 3 },
        }"
        :modules="[Navigation]"
      >
        <swiper-slide v-for="(item, i) in data.list" :key="item">
          <UtilsTrackVisibility :callback="() => handledatalayer(item)">
            <nuxt-link
              class="menu-card-new"
              :class="[
                activeSlide === i ? 'active' : '',
                !item.video_url ? 'no-video' : '',
              ]"
              :href="`${basePath}/menu/${item.link}`"
              target="_blank"
              @mouseenter="handleVideoHover(`menu-video-${i}`)"
              @mouseleave="handleVideoUnhover(`menu-video-${i}`)"
            >
              <video
                :id="`menu-video-${i}`"
                class="menu-video"
                muted
                loop
                preload="auto"
                playsinline
              >
                <source :src="item.video_url" type="video/mp4" />
              </video>
              <AntiImage
                :src="item.image_url || ''"
                :class="['img-fluid', 'img-menu']"
                :alt="item.name || 'Icon'"
              />
              <div class="menu-body">
                <h3>{{ item.name }}</h3>
                <p class="mb-0">{{ item.description }}</p>
              </div>
            </nuxt-link>
          </UtilsTrackVisibility>
        </swiper-slide>
      </swiper>
      <!-- <div class="row">
        <div
          v-for="(item, i) in data?.list"
          :class="`col-lg-${data?.list?.length >= 3 ? '4' : '6'}`"
          :key="i"
        >
          <UtilsTrackVisibility :callback="() => handledatalayer(item)">
            <AntiCard
              variant="overlay"
              :class-name="[
                'menu-card text-uppercase',
                anim(2 + i, 'revealBlockInUp'),
              ]"
              :img="item.image_url"
              :img-ratio="data?.list?.length >= 3 ? 'r-4-3' : 'r-16-9'"
              img-overlay="10"
              :title="item.name"
              :text="item.description"
              :link="item.link"
              target="_blank"
              @click="() => clickCard(item)"
            />
          </UtilsTrackVisibility>
        </div>
      </div> -->
    </div>
  </section>
</template>
