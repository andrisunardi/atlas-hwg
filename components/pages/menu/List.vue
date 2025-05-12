<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import { dataLayer } from "@/utils/Utils"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const [target, anim] = useScrollAnim()
const route = useRoute()

const pathname = route.path

const segments = pathname.split("/")
const basePath = segments.slice(0, 2).join("/")

const handleVideoHover = (id: string) => {
  const vid = document.getElementById(id)
  if (vid && width.value >= 768) vid.play()
}

const handleVideoUnhover = (id: string) => {
  const vid = document.getElementById(id)

  if (vid && width.value >= 768) vid.pause()
}
</script>

<template>
  <section
    v-if="data?.list.length > 0"
    class="sc-menu-list pt-3 pb-5 pt-md-5"
    ref="target"
  >
    <div class="container">
      <small class="text-muted text-uppercase">{{ data.subtitle }}</small>
      <h2 :class="['section-title mb-5', anim(1)]">
        <span v-html="data.title" />
      </h2>
      <div v-if="data.button" class="d-flex justify-content-center mb-4">
        <AntiButton
          variant="link"
          :id="`btn-view-events`"
          size=""
          :class-name="['py-0', anim(2)]"
          :link="data.button.link"
        >
          {{ data.button.title }}
        </AntiButton>
      </div>
    </div>
    <div class="container px-sm-down-0">
      <div class="row">
        <div
          v-for="(item, i) in data?.list"
          :class="`col-lg-${data?.list?.length >= 3 ? '4' : '6'} mb-md-3`"
          :key="i"
        >
          <UtilsTrackVisibility
            :callback="
              () => dataLayer({ event: 'view_menus', content_title: item.name })
            "
          >
            <nuxt-link
              class="menu-card-new"
              :class="[!item.video_url ? 'no-video' : '']"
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
                <h2>{{ item.name }}</h2>
                <p class="mb-0">{{ item.description }}</p>
              </div>
            </nuxt-link>
          </UtilsTrackVisibility>
        </div>
      </div>
    </div>
  </section>
</template>
