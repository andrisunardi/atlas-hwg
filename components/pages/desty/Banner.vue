<script setup>
import { useScrollAnim } from "@/hooks/useScrollAnim"

const { poster, video, title1, title2, title3 } = defineProps([
  "poster",
  "video",
  "title1",
  "title2",
  "title3",
])

// const videoRef = ref(null)

const [target, anim] = useScrollAnim()

// onMounted(() => {
//   videoRef.value.play()
// })
</script>

<template>
  <div class="sc-desty-banner" ref="target">
    <AntiImage :src="poster" class-name="desty-video" alt="poster" />
    <!-- <video
      class="desty-video"
      muted
      loop
      preload="auto"
      ref="videoRef"
      :poster="poster"
    >
      <source :src="video" type="video/mp4" />
    </video> -->
    <!-- <AntiImage
      src="/img/desty/desty-vector.svg"
      class-name="desty-gfx"
      alt="desty"
    /> -->
    <div class="banner-body">
      <div class="container">
        <div class="overflow-hidden">
          <h2 class="banner-label" :class="anim(1, 'slideInUp')">Welcome To</h2>
        </div>
        <h1 class="banner-title">
          <div class="overflow-hidden">
            <span :class="anim(2, 'slideInUp')">{{ title1 }}</span>
          </div>
          <div class="overflow-hidden">
            <span :class="anim(3, 'slideInUp')">{{ title2 }}</span>
          </div>
          <div class="overflow-hidden">
            <span :class="anim(4, 'slideInUp')">{{ title3 }}</span>
          </div>
        </h1>
      </div>
    </div>
  </div>
</template>
