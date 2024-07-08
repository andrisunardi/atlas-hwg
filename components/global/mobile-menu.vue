<script setup lang="ts">
import { onClickOutside } from "@vueuse/core"
import { LottieAnimation } from "lottie-web-vue"

import { superClubMenu, beachClubMenu, defaultMenu } from "@/data/navbar-list"
import vector from "@/assets/lottie/vector-menu.json"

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
  console.log("wew?")
  mobileLoginNav.value = !mobileLoginNav.value
}

function filteredNavbarMenu() {
  if (router.currentRoute.value.path.includes("super-club")) {
    return superClubMenu
  } else if (router.currentRoute.value.path.includes("beach-club")) {
    return beachClubMenu
  }
  return defaultMenu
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
          :class="props.open ? `fadeInUp d${2}` : `fadeOutUp d${2}`"
        />
        <li
          v-if="authApi.authenticated === true"
          :class="[
            'nav-item mobile-login we',
            props.open ? `fadeInUp d${3}` : `fadeOutUp d${3}`,
          ]"
          @click="toggleMobileLoginNav"
        >
          <div class="d-flex justify-content-center align-items-center">
            <img
              src="/img/common/img_profile.png"
              class="img-fluid nav-profile-img mr-2"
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
                    item.url === '#logout' ? openLogout() : toggleMobileNav()
                  "
                >
                  {{ item.title }}
                </nuxt-link>
              </li>
            </ul>
          </div>
        </li>
        <li
          v-if="authApi.authenticated === true"
          :class="[
            'nav-item',
            props.open ? `fadeInUp d${4}` : `fadeOutUp d${4}`,
          ]"
        >
          <nuxt-link to="/beach-club/membership">Membership</nuxt-link>
        </li>
        <li
          v-if="authApi.authenticated === false"
          :class="[
            'nav-item',
            props.open ? `fadeInUp d${3}` : `fadeOutUp d${3}`,
          ]"
        >
          <nuxt-link to="/account/login">Login</nuxt-link>
        </li>
      </ul>
    </div>
    <!-- <div :class="['bottom-menu py-main']">
      <div class="container d-block">
        <AntiButton
          id="nav-link-button"
          variant=""
          :class="[
            'btn-outline-white menu-button',
            props.open ? `fadeInDown d${3}` : `fadeOutDown d${3}`,
          ]"
          :link="`${
            isSuperClub === true ? '/super-club' : '/beach-club'
          }/reservation`"
        >
          BOOK RESERVATION
        </AntiButton>
        <Social
          theme="white"
          :class="[
            'social-list',
            props.open ? `fadeInDown d${4}` : `fadeOutDown d${4}`,
          ]"
        />
      </div>
    </div> -->
  </div>
</template>

<style></style>
