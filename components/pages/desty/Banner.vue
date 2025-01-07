<script setup>
import { useScrollAnim } from "@/hooks/useScrollAnim"

const { poster, video, headlines, subtitle } = defineProps([
  "poster",
  "video",
  "headlines",
  "subtitle",
])

const videoRef = ref(null)

const [target, anim] = useScrollAnim()

onMounted(() => videoRef.value && videoRef.value.play())
</script>

<template>
  <div class="sc-desty-banner" ref="target">
    <AntiImage
      v-if="!video"
      :src="poster"
      class-name="desty-video"
      alt="poster"
    />
    <video
      v-if="video"
      class="desty-video"
      muted
      loop
      preload="auto"
      ref="videoRef"
      :poster="poster"
    >
      <source :src="video" type="video/mp4" />
    </video>
    <!-- <AntiImage
      src="/img/desty/desty-vector.svg"
      class-name="desty-gfx"
      alt="desty"
    /> -->
    <div class="banner-body">
      <div class="container">
        <div class="overflow-hidden">
          <h2 class="banner-label" :class="anim(1, 'slideInUp')">
            {{ subtitle }}
          </h2>
        </div>
        <h1 class="banner-title">
          <div v-for="(item, i) in headlines" class="overflow-hidden" :key="i">
            <span :class="anim(2 + i, 'slideInUp')">{{ item }}</span>
          </div>
          <!-- <div class="overflow-hidden">
            <span :class="anim(2, 'slideInUp')">{{ title1 }}</span>
          </div>
          <div class="overflow-hidden">
            <span :class="anim(3, 'slideInUp')">{{ title2 }}</span>
          </div>
          <div class="overflow-hidden">
            <span :class="anim(4, 'slideInUp')">{{ title3 }}</span>
          </div> -->
        </h1>
      </div>
    </div>
  </div>
</template>
