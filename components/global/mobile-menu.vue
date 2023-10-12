<script setup lang="ts">
import { LottieAnimation } from "lottie-web-vue"

import { useGlobalStore } from "@/store/global"

import vector from "@/assets/lottie/vector-menu.json"

const props = defineProps<{
  open: boolean
}>()

const store = useGlobalStore()

const animation = ref()
const animationData = ref(vector)

watch(
  () => props.open,
  (newValue) => {
    playAnimation()
  }
)

function playAnimation() {
  if (animation) {
    animation.value.play()
  }
}

function playReverse() {
  if (animation) {
    animation.value.setDirection(-1)
  }
}
</script>

<template>
  <div :class="['mobile-menu py-main', props.open ? 'show' : 'hide']">
    <LottieAnimation
      :animation-data="animationData"
      :speed="1"
      :auto-play="false"
      :reverse="!props.open"
      class="img-menu"
      ref="animation"
    />
    <div class="container">
      <ul class="nav-list">
        <li
          v-for="(item, i) in store.listMenu"
          :key="i"
          :class="['nav-item', `anim-${i + 1}`]"
        >
          <nuxt-link :to="item.link">
            {{ item.title }}
          </nuxt-link>
        </li>
      </ul>
    </div>
    <div class="bottom-menu py-main">
      <div class="container d-block">
        <AntiButton
          id="nav-link-button"
          variant=""
          class="btn-outline-white menu-button anim-6"
          link="/"
        >
          RESERVE
        </AntiButton>
        <Social theme="white" class="social-list anim-7" />
      </div>
    </div>
  </div>
</template>

<style></style>
