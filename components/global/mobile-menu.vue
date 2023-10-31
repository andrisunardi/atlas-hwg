<script setup lang="ts">
import { LottieAnimation } from "lottie-web-vue"
import { superClubMenu, beachClubMenu, defaultMenu } from "@/components/data"
import { useGlobalStore } from "@/store/global"
import vector from "@/assets/lottie/vector-menu.json"

const router = useRouter()
const props = defineProps<{
  open: boolean
}>()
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

function filteredNavbarMenu() {
  if (router.currentRoute.value.path.includes("super-club")) {
    return superClubMenu
  } else if (router.currentRoute.value.path.includes("beach-club")) {
    return beachClubMenu
  }

  return defaultMenu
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
        <li :class="['nav-item active', `anim-${1}`]">
          <nuxt-link to="/"> Home </nuxt-link>
        </li>
        <li
          v-for="(item, i) in filteredNavbarMenu()"
          :key="i"
          :class="['nav-item', `anim-${i + 2}`]"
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
