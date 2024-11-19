<script setup lang="ts">
import { onClickOutside } from "@vueuse/core"
import { LottieAnimation } from "lottie-web-vue"

import { superClubMenu, beachClubMenu, defaultMenu } from "@/data/navbar-list"
import vector from "@/assets/lottie/vector-menu.json"

import { dataLayer } from "@/utils/Utils"

const authApi = useAuth()

const router = useRouter()
const route = useRoute()

const currentPath = ref(route.path)
const props = defineProps<{
  open: boolean
  dropdownList: any
  loggedInList: any
  filteredNavbarTitle: Function
  toggleMobileNav: Function
  openLogout: Function
}>()
const animation = ref()
const animationData = ref(vector)
const dropdownNav = ref(false)
const dropdownRef = ref(null)

const mobileLoginNav = ref(false)
const mobileLoginRef = ref(null)

// const isSuperClub = router.currentRoute.value.path.includes("super-club")

function playAnimation() {
  if (animation) {
    setTimeout(() => {
      animation.value.setDirection(1)
      animation.value.play()
    }, 500)
  }
}

function playReverse() {
  if (animation) {
    animation.value.setDirection(-1)
    animation.value.play()
  }
}

function toggleDropdownNav() {
  dropdownNav.value = !dropdownNav.value
}

function toggleMobileLoginNav() {
  mobileLoginNav.value = !mobileLoginNav.value
}

function filteredNavbarMenu() {
  if (router.currentRoute.value.path.includes("super-club")) {
    return superClubMenu
  } else if (router.currentRoute.value.path.includes("beach-club")) {
    return beachClubMenu
  }
  return beachClubMenu
}

watch(
  () => props.open,
  (newValue) => {
    if (newValue) {
      playAnimation()
    } else {
      playReverse()
    }
  }
)

watch(
  () => route.path,
  (newValue) => {
    currentPath.value = route.path
  }
)

onClickOutside(dropdownRef, () => (dropdownNav.value = false))
onClickOutside(mobileLoginRef, () => (mobileLoginNav.value = false))
</script>

<template>
  <div :class="['mobile-menu py-main', props.open ? 'show' : 'hide']">
    <LottieAnimation
      :animation-data="animationData"
      :speed="1"
      :auto-play="false"
      class="img-menu"
      ref="animation"
    />
    <div class="container position-relative">
      <div ref="dropdownRef" class="dropdown-position">
        <AntiButton
          variant=""
          :class="[
            'dropdown-button',
            props.open ? `fadeInUp d${1}` : `fadeOutUp d${1}`,
          ]"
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
              <nuxt-link
                :class="[
                  'list-item',
                  filteredNavbarTitle() === item.title ? 'active' : '',
                ]"
                @click="toggleMobileNav()"
                :href="item.url"
              >
                {{ item.title }}
              </nuxt-link>
            </li>
          </ul>
        </div>
      </div>
      <ul class="nav-list w-100">
        <li
          v-for="(item, i) in filteredNavbarMenu()"
          :key="i"
          :class="[
            'nav-item',
            currentPath === item.link ? 'active' : '',
            props.open ? `fadeInUp d${3 + i}` : `fadeOutUp d${3 + i}`,
          ]"
        >
          <nuxt-link @click="toggleMobileNav()" :to="item.link">
            {{ item.title }}
          </nuxt-link>
        </li>
        <hr
          class="border-white w-100"
          :class="props.open ? `fadeInUp d${9}` : `fadeOutUp d${9}`"
        />
        <li
          v-if="authApi.authenticated === true"
          :class="[
            'nav-item mobile-login we',
            props.open ? `fadeInUp d${10}` : `fadeOutUp d${10}`,
          ]"
          @click="toggleMobileLoginNav"
        >
          <div class="d-flex justify-content-center align-items-center">
            <NuxtImg
              loading="lazy"
              :src="
                authApi?.accountInfo?.image_url || '/img/common/img_profile.png'
              "
              class="img-fluid aspect-circle nav-profile-img mr-2"
              alt="profile"
            />
          </div>
          <span>{{ authApi?.accountInfo?.name }}</span>
          <div class="ml-2 angle-down" />
          <div
            ref="mobileLoginRef"
            class="mobile-login-wrapper"
            :class="mobileLoginNav ? '' : 'hide'"
          >
            <ul class="mobile-login-list">
              <li
                v-for="(item, i) in loggedInList"
                :class="item.url === '#logout' ? 'logout-text' : ''"
                :key="i"
              >
                <nuxt-link
                  :class="[
                    filteredNavbarTitle() === item.title ? 'active' : '',
                  ]"
                  :href="item.url"
                  @click="
                    () => {
                      if (item.dataLayer)
                        dataLayer({
                          event: item.dataLayer,
                        })
                      if (item.url === '#logout') openLogout()
                      else toggleMobileNav()
                    }
                  "
                >
                  {{ item.title }}
                </nuxt-link>
              </li>
            </ul>
          </div>
        </li>
        <li
          v-if="authApi.authenticated === false"
          :class="[
            'nav-item',
            props.open ? `fadeInUp d${10}` : `fadeOutUp d${10}`,
          ]"
        >
          <nuxt-link
            to="/account/login"
            @click="
              () => {
                toggleMobileNav()
                dataLayer({
                  event: 'click_login_header',
                })
              }
            "
          >
            Login
          </nuxt-link>
        </li>
        <!-- <li
          :class="[
            'nav-item',
            props.open ? `fadeInUp d${11}` : `fadeOutUp d${11}`,
          ]"
        >
          <nuxt-link
            to="/membership"
            @click="
              () => {
                toggleMobileNav()
                dataLayer({
                  event: 'click_membership_header',
                })
              }
            "
          >
            Membership
          </nuxt-link>
        </li> -->
      </ul>
    </div>
  </div>
</template>

<style></style>
