<script lang="ts" setup>
import moment from "moment-timezone"
import { useModal } from "vue-final-modal"
import { onClickOutside } from "@vueuse/core"

import ModalLogout from "@/components/global/modal-logout.vue"
import GlobalMobileMenu from "@/components/global/mobile-menu.vue"
import NavbarMarquee from "@/components/global/navbar-marquee.vue"

import { useGlobalStore } from "@/store/global"
import { dataLayer } from "@/utils/Utils"
import { superClubMenu, beachClubMenu, defaultMenu } from "@/data/navbar-list"

const { navbarAlt } = defineProps({
  navbarAlt: {
    type: Boolean,
    default: false,
  },
})

const authApi = useAuth()
const page = usePage()
const route = useRoute()
const router = useRouter()
const store = useGlobalStore()
const mobileNav = ref(false)

const dropdownNav = ref(false)
const dropdownRef = ref(null)

const loggedNav = ref(false)
const loggedRef = ref(null)

const navState = computed(() => {
  return store // Access the global state
})
const isSuperClub = computed(() => route.path.includes("super-club"))
const isMenu = computed(() => route.path.includes("/menu"))

const time = ref("")

const marqueeData = await page.getMarquee()

// const marqueeText = ref(
//   "The Biggest Beachclub in The World & The Biggest Nightclub in Bali. A Single Journey of Multiple Wonders."
// )

const dropdownList = [
  { title: "Atlas Beach Club", url: "/beach-club" },
  { title: "Atlas Super Club", url: "/super-club" },
]

const loggedInList = [
  {
    title: "My Reservation",
    url: "/account/my-reservation",
    dataLayer: "click_myreservation_header",
  },
  // { title: "My Membership", url: "/account/membership" },
  { title: "My Voucher", url: "/account/my-voucher" },
  { title: "Manage Profile", url: "/account/manage-profile" },
  { title: "Logout", url: "#logout", dataLayer: "click_logout_header" },
]

const { open: openLogout, close } = useModal({
  component: ModalLogout,
  attrs: computed(() => {
    return {
      type: "reservation",
      onClose() {
        close()
      },
    }
  }),
})

onMounted(() => {
  handleTimeInterval()
  if (isMenu.value) {
    store.navbarScrolled = true
    return
  }
  window.addEventListener("scroll", handleScroll)
})

function handleScroll() {
  if (window.pageYOffset > 50) {
    store.navbarScrolled = true
  } else {
    store.navbarScrolled = false
  }
}

function toggleMobileNav() {
  mobileNav.value = !mobileNav.value
}

function toggleDropdownNav() {
  dropdownNav.value = !dropdownNav.value
}

function toggleLoggedNav() {
  loggedNav.value = !loggedNav.value
}

function filteredNavbarMenu() {
  if (router.currentRoute.value.path.includes("super-club")) {
    return superClubMenu.filter((x) => x.title !== "Home")
  } else if (router.currentRoute.value.path.includes("beach-club")) {
    return beachClubMenu.filter((x) => x.title !== "Home")
  }
  return beachClubMenu.filter((x) => x.title !== "Home")
}

function filteredNavbarTitle() {
  if (router.currentRoute.value.path.includes("super-club")) {
    return "Atlas Super Club"
  } else if (router.currentRoute.value.path.includes("beach-club")) {
    return "Atlas Beach Club"
  }
  return "Atlas Beach Club"
}

function handleTimeInterval() {
  setInterval(() => {
    time.value = moment().format("HH:mm A")
  }, 1000)
}

const isActive = (routePath: string) => {
  const newActive = computed(() => router.currentRoute.value.path === routePath)
  return newActive.value
}

const setItemId = () => {
  localStorage.setItem("item_reserve", "click_reserve_header")
  localStorage.setItem("item_name", "Click Reserve Header")
}

onClickOutside(dropdownRef, () => (dropdownNav.value = false))
onClickOutside(loggedRef, () => (loggedNav.value = false))

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll)
})
</script>

<template>
  <nav
    :class="[
      'navbar',
      'fixed-top',
      navbarAlt ? 'is-scrolled' : '',
      navState.navbarScrolled ? 'is-scrolled' : '',
    ]"
  >
    <div class="navbar-top">
      <div class="container">
        <div class="row">
          <div class="col-md-4 col-xxl-3 col-left">
            <!-- <p class="invisible">23°C</p> -->
            <p>{{ time }} (GMT+8)</p>
            <p>-8.665, 115.139</p>
          </div>
          <div class="col-md-8 col-xxl-9 col-right">
            <NavbarMarquee :data="marqueeData?.name" />
          </div>
        </div>
      </div>
    </div>
    <div class="container navbar-container desktop">
      <div class="row">
        <div class="col-6 col-xl-5 col-left">
          <ul class="nav-list">
            <li
              v-for="(item, i) in filteredNavbarMenu()"
              :key="i"
              class="nav-item"
            >
              <AntiButton
                variant="link"
                :class="['nav-button', isActive(item.link) ? 'active' : '']"
                :link="item.link"
              >
                {{ item.title }}
              </AntiButton>
            </li>
          </ul>
        </div>
        <div class="col-1 col-xl-2 col-middle">
          <nuxt-link :to="isSuperClub === true ? '/super-club' : '/beach-club'">
            <NuxtImg
              loading="lazy"
              v-if="(navState.navbarScrolled || navbarAlt) && !isSuperClub"
              src="/img/navbar/img_navbar-primary.png"
              class="img-fluid navbar-img"
              alt="Navbar"
            />
            <NuxtImg
              loading="lazy"
              v-else
              :src="
                !isSuperClub
                  ? '/img/navbar/img_navbar-white-2.png'
                  : '/img/navbar/img_navbar-super.png'
              "
              class="img-fluid navbar-img"
              alt="Navbar"
            />
          </nuxt-link>
        </div>
        <div class="col-5 col-xl-5 col-right">
          <ul class="nav-dropdown">
            <li ref="dropdownRef" class="nav-item position-relative">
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
            </li>
            <li ref="loggedRef" class="nav-item position-relative">
              <AntiButton
                v-if="authApi.authenticated"
                variant=""
                class="dropdown-button"
                @click="toggleLoggedNav"
              >
                <NuxtImg
                  loading="lazy"
                  :src="
                    authApi?.accountInfo?.image_url ||
                    '/img/common/img_profile.png'
                  "
                  class="img-fluid aspect-circle nav-profile-img"
                  alt="profile"
                />
              </AntiButton>
              <AntiButton
                v-if="!authApi.authenticated"
                variant="link"
                :class="['nav-button']"
                link="/account/login"
                @click="
                  () =>
                    dataLayer({
                      event: 'click_login_header',
                    })
                "
              >
                Login
              </AntiButton>
              <div
                :class="['dropdown-wrapper logged-in', loggedNav ? '' : 'hide']"
              >
                <ul class="dropdown-list">
                  <li
                    v-for="(item, i) in loggedInList"
                    @click="toggleLoggedNav"
                    :key="i"
                  >
                    <nuxt-link
                      :class="[
                        'list-item',
                        filteredNavbarTitle() === item.title ? 'active' : '',
                        item.url === '#logout' ? 'logout-text' : '',
                      ]"
                      :href="item.url"
                      @click="
                        () => {
                          if (item.dataLayer)
                            dataLayer({
                              content_title: item.title,
                              event: item.dataLayer,
                            })
                          if (item.url === '#logout') openLogout()
                        }
                      "
                    >
                      <span>
                        {{ item.title }}
                      </span>
                    </nuxt-link>
                  </li>
                </ul>
              </div>
            </li>
            <!-- <li class="nav-item">
              <AntiButton
                variant="link"
                :class="['nav-button']"
                link="/membership"
                @click="
                  () => {
                    dataLayer({
                      event: 'click_membership_header',
                    })
                  }
                "
              >
                Membership
              </AntiButton>
            </li> -->
            <li class="nav-item">
              <AntiButton
                variant="outline-light"
                class="btn-navbar"
                :link="`${
                  isSuperClub === true ? '/super-club' : '/beach-club'
                }/reservation`"
                @click="
                  () => {
                    setItemId()
                    dataLayer({
                      event: 'click_reserve_header',
                      content_title: 'reserve',
                    })
                  }
                "
              >
                Reserve
              </AntiButton>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="container navbar-container mobile">
      <div class="col-left">
        <nuxt-link :to="isSuperClub === true ? '/super-club' : '/beach-club'">
          <NuxtImg
            loading="lazy"
            v-if="(navState.navbarScrolled || navbarAlt) && !isSuperClub"
            src="/img/navbar/img_navbar-primary.svg"
            class="img-fluid navbar-img"
            alt="Navbar"
          />
          <NuxtImg
            loading="lazy"
            v-else
            :src="
              !isSuperClub
                ? '/img/navbar/img_navbar-white-2.png'
                : '/img/navbar/img_navbar-super.png'
            "
            class="img-fluid navbar-img"
            alt="Navbar"
          />
        </nuxt-link>
      </div>
      <div class="col-right">
        <AntiButton
          variant="outline-light"
          class="btn-navbar mr-2"
          :link="`${
            isSuperClub === true ? '/super-club' : '/beach-club'
          }/reservation`"
          @click="
            () => {
              setItemId()
              dataLayer({
                event: 'click_reserve_header',
                content_title: 'reserve',
              })
            }
          "
        >
          Reserve
        </AntiButton>
        <AntiButton
          variant=""
          size=""
          :id="`mobile-hamburger-button`"
          :className="['burger-menu', mobileNav ? 'open' : '']"
          :onClick="toggleMobileNav"
        >
          <div class="btn-line first" />
          <div class="btn-line second" />
          <div class="btn-line third" />
        </AntiButton>
      </div>
    </div>
    <GlobalMobileMenu
      :open="mobileNav"
      :loggedInList="loggedInList"
      :dropdownList="dropdownList"
      :filteredNavbarTitle="filteredNavbarTitle"
      :toggleMobileNav="toggleMobileNav"
      :openLogout="openLogout"
    />
  </nav>
</template>

<style></style>
