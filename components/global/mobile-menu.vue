<script setup lang="ts">
import { onClickOutside } from "@vueuse/core"
import { LottieAnimation } from "lottie-web-vue"

import { superClubMenu, beachClubMenu, defaultMenu } from "@/components/data"
import vector from "@/assets/lottie/vector-menu.json"

const route = useRoute()
const path = route.path
const currentPath = ref(route.path)
const props = defineProps<{
  open: boolean
  dropdownList: any
  filteredNavbarTitle: Function
  toggleMobileNav: Function
}>()
const animation = ref()
const animationData = ref(vector)
const dropdownNav = ref(false)
const dropdownRef = ref(null)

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

function toggleDropdownNav() {
  dropdownNav.value = !dropdownNav.value
}

function filteredNavbarMenu() {
  if (path.includes("super-club")) {
    return superClubMenu
  } else if (path.includes("beach-club")) {
    return beachClubMenu
  }

  return defaultMenu
}

watch(
  () => props.open,
  (newValue) => {
    playAnimation()
  }
)

watch(
  () => route.path,
  (newValue) => {
    currentPath.value = route.path
  }
)

onClickOutside(dropdownRef, () => (dropdownNav.value = false))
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
    <div class="container position-relative">
      <div ref="dropdownRef" class="dropdown-position">
        <AntiButton
          variant=""
          class="dropdown-button"
          @click="toggleDropdownNav"
        >
          {{ filteredNavbarTitle() }}
        </AntiButton>
        <div :class="['dropdown-wrapper', dropdownNav ? '' : 'hide']">
          <ul class="dropdown-list">
            <li
              v-for="(item, i) in dropdownList"
              @click="toggleDropdownNav"
              :key="i"
            >
              <a
                :class="[
                  'list-item',
                  filteredNavbarTitle() === item.title ? 'active' : '',
                ]"
                :href="item.url"
              >
                {{ item.title }}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <ul class="nav-list">
        <li
          :class="[
            'nav-item',
            currentPath === '/' ? 'active' : '',
            `anim-${1}`,
          ]"
        >
          <nuxt-link @click="toggleMobileNav" to="/"> Home </nuxt-link>
        </li>
        <li
          v-for="(item, i) in filteredNavbarMenu()"
          :key="i"
          :class="[
            'nav-item',
            currentPath.includes(item.link) ? 'active' : '',
            `anim-${i + 2}`,
          ]"
        >
          <nuxt-link @click="toggleMobileNav" :to="item.link">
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
