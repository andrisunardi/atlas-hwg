<script lang="ts" setup>
import GlobalMobileMenu from "@/components/global/mobile-menu.vue"
import { useGlobalStore } from "@/store/global"
import moment from "moment-timezone"

const store = useGlobalStore()

const mobileNav = ref(false)

const navState = computed(() => {
  return store // Access the global state
})

const time = ref("")
const marqueeText = ref(
  "The Biggest Beachclub in The World & The Biggest Nightclub in Bali. A Single Journey of Multiple Wonders."
)

onMounted(() => {
  window.addEventListener("scroll", handleScroll)
  handleTimeInterval()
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

function handleTimeInterval() {
  setInterval(() => {
    time.value = moment.tz("Asia/Makassar").format("HH:mm A")
  }, 1000)
}
</script>

<template>
  <nav
    :class="[
      'navbar',
      'fixed-top',
      navState.navbarAlt ? 'is-scrolled' : '',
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
            <MarqueeText>
              {{ marqueeText }}
            </MarqueeText>
          </div>
        </div>
      </div>
    </div>
    <div class="container navbar-container desktop">
      <div class="row">
        <!-- <div class="col-5 col-left">
          <ul class="nav-list">
            <li class="nav-item">
              <AntiButton
                variant="link"
                class="nav-button"
                link="https://atlasbeachfest.com/"
              >
                About
              </AntiButton>
            </li>
            <li class="nav-item">
              <AntiButton
                variant="link"
                class="nav-button"
                link="https://atlasbeachfest.com/news-article/"
              >
                What's On
              </AntiButton>
            </li>
            <li class="nav-item">
              <AntiButton
                variant="link"
                class="nav-button"
                link="https://atlasbeachfest.com/private-event/"
              >
                Private Events & VIP
              </AntiButton>
            </li>
            <li class="nav-item">
              <AntiButton variant="link" class="nav-button">Offers</AntiButton>
            </li>
          </ul>
        </div> -->
        <div class="col-2 col-middle">
          <img
            v-if="navState.navbarScrolled || navState.navbarAlt"
            src="/img/navbar/img_navbar-primary.png"
            class="img-fluid navbar-img"
            alt="Navbar"
          />
          <img
            v-else
            src="/img/navbar/img_navbar-white-2.png"
            class="img-fluid navbar-img"
            alt="Navbar"
          />
        </div>
        <div class="col-10 col-left col-right">
          <ul class="nav-list nav-dropdown">
            <li class="nav-item">
              <AntiButton
                variant="link"
                size=""
                id="nav-link-event"
                class-name="nav-button"
                link="https://atlasbeachfest.com/news-article/"
              >
                What's On
              </AntiButton>
            </li>
            <li class="nav-item">
              <AntiButton
                variant="link"
                size=""
                id="nav-link-privateevents"
                class-name="nav-button"
                link="https://atlasbeachfest.com/private-event/"
              >
                Private Events & VIP
              </AntiButton>
            </li>
            <li class="nav-item">
              <AntiButton
                variant="link"
                size=""
                id="nav-link-offers"
                class-name="nav-button"
                link="https://atlasbeachfest.com/party-and-stay/"
              >
                Offers
              </AntiButton>
            </li>
            <li class="nav-item">
              <AntiButton
                variant=""
                size=""
                id="nav-link-rsvp"
                class-name="btn-outline-light btn-navbar"
                link="https://reservation.atlasbeachfest.com/"
              >
                Reserve
              </AntiButton>
            </li>
          </ul>
          <!-- <ul class="nav-dropdown">
            <li class="nav-item">Atlas Beach Fest</li>
            <li class="nav-item">
              <AntiButton variant="outline-light" class="btn-navbar">
                Reserve
              </AntiButton>
            </li>
          </ul> -->
        </div>
      </div>
    </div>
    <div class="container navbar-container mobile">
      <div class="col-left">
        <img
          v-if="navState.navbarScrolled"
          src="/img/navbar/img_navbar-primary.svg"
          class="img-fluid navbar-img"
          alt="Navbar"
        />
        <img
          v-else
          src="/img/navbar/img_navbar-white.svg"
          class="img-fluid navbar-img"
          alt="Navbar"
        />
      </div>
      <div class="col-right">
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
    <GlobalMobileMenu :open="mobileNav" />
  </nav>
</template>

<style></style>
