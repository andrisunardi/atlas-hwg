<script setup>
import { useGlobalStore } from "@/store/global"
import GlobalLoader from "@/components/global/loader.vue"
import Social from "@/components/global/social.vue"
import { dataLayer } from "@/utils/Utils"

const store = useGlobalStore()
const route = useRoute()

const loaderState = computed(() => store.loader)
const navState = computed(() => store)

const isSuperClub = computed(() => route.path.includes("super-club"))

const setItemId = () => {
  localStorage.setItem("item_reserve", "click_desty_header")
  localStorage.setItem("item_name", "Click Desty Header")
}

function handleScroll() {
  if (window.pageYOffset > 50) {
    store.navbarScrolled = true
  } else {
    store.navbarScrolled = false
  }
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll)

  setTimeout(() => {
    store.loader = false
  }, 1500)
})
onUnmounted(() => window.removeEventListener("scroll", handleScroll))
</script>

<template>
  <div>
    <NuxtLoadingIndicator />
    <GlobalLoader />
    <div :class="loaderState ? 'd-none' : ''">
      <div class="container px-0 mw-sm">
        <nav
          class="desty-navbar py-3"
          :class="[
            'navbar',
            'fixed-top',
            navState.navbarScrolled ? 'is-scrolled' : '',
          ]"
        >
          <div class="container mw-sm">
            <nuxt-link
              :to="isSuperClub === true ? '/super-club' : '/beach-club'"
            >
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
            <AntiButton
              variant="primary"
              :link="`${
                isSuperClub === true ? '/super-club' : '/beach-club'
              }/reservation`"
              class-name="desty-reserve"
              @click="
                () => {
                  setItemId()
                  dataLayer({
                    event: 'click_reserve_header',
                    content_title: 'reserve',
                    content_section: 'Go Page',
                  })
                }
              "
            >
              Reserve
            </AntiButton>
          </div>
        </nav>
        <slot />
        <div class="desty-footer pb-2">
          <div class="container mw-sm">
            <div class="desty-social">
              <Social />
            </div>
            <div>
              <p class="font-size-14px text-center">
                © 2024 Atlas Beach Fest — All rights reserved. <br />
                Site by
                <a
                  href="https://antikode.com"
                  class="font-weight-bold text-secondary"
                  >Antikode</a
                >.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
