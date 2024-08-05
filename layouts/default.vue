<template>
  <div>
    <NuxtLoadingIndicator />
    <GlobalLoader />
    <div :class="loaderState ? 'd-none' : ''">
      <GlobalNavbar :navbarAlt="handleNavAlt()" />
      <slot />
      <GlobalFooter />
      <AntiButton
        variant="link"
        :class="['btn btn-whatsapp', waScroll ? 'show' : '']"
        link="https://api.whatsapp.com/send?fbclid=PAAaaSUYuChoj1zFQ38F5ZVeYebmoBh8Zf5PxCvvfGY9wGzOa0s4Ykyp22kmo_aem_Abzfd1qPBBF33tFX-jU1EZ2pvVaYTZUkIRCdp3ujEOgf68AYLOF-jTr-pYwQMnfH5cI&phone=6281119082168"
        target="_blank"
        @click="
          () =>
            dataLayer({
              event: 'contact_us',
              contact_type: 'WhatsApp', // Talk to us
              contact_section: 'Floating Button',
            })
        "
      >
        <NuxtImg src="/img/common/img_icon-wa.svg" class="img-fluid" alt="wa" />
      </AntiButton>
    </div>
    <ModalsContainer />
  </div>
</template>

<script setup>
import { ModalsContainer } from "vue-final-modal"

import "swiper/css"
import "swiper/css/navigation"
import GlobalNavbar from "@/components/global/navbar.vue"
import GlobalFooter from "@/components/global/footer.vue"
import GlobalLoader from "@/components/global/loader.vue"
// import initSmoothScrolling from "@/hooks/useSmoothScrolling"
import { computed, onMounted } from "vue"
import { useGlobalStore } from "@/store/global"

import { dataLayer } from "@/utils/Utils"

const route = useRoute()
const store = useGlobalStore()
const waScroll = ref(false)
const navAlt = ref(false)

const loaderState = computed(() => {
  return store.loader
})

function handleScroll() {
  if (window.pageYOffset > 50) {
    waScroll.value = true
  } else {
    waScroll.value = false
  }
}

function handleNavAlt() {
  let isAlt
  const listPage = [
    "contact-us",
    "faq",
    "menu",
    "daybed",
    "events/",
    "news/",
    "membership/benefit",
  ]
  const route = useRoute()
  listPage.forEach((item) => {
    const validateAlt = route.fullPath.includes(item)

    if (validateAlt) isAlt = true
  })

  return isAlt
}

async function changeTheme() {
  const page = usePage()
  const outlet_id = page.getOutletId

  if (outlet_id === BEACH_CLUB_OUTLET_ID) {
    document.querySelector("body").classList.remove("bd-dark")
    document.documentElement.style.setProperty("--primary", "#12C9D3")
    document.documentElement.style.setProperty("--secondary", "#374299")
    document.documentElement.style.setProperty("--modal-bg", "#ffffff")
    document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")

    const getCookie = useCookie("outlet_id")
    getCookie.value = BEACH_CLUB_OUTLET_ID
  } else {
    document.querySelector("body").classList.add("bd-dark")
    document.documentElement.style.setProperty("--primary", "#EE9522")
    document.documentElement.style.setProperty("--secondary", "#ffffff")
    document.documentElement.style.setProperty("--modal-bg", "#000000")
    document.documentElement.style.setProperty("--cyan-light", "#1e1e1e")

    const getCookie = useCookie("outlet_id")
    getCookie.value = NIGHT_CLUB_OUTLET_ID
  }
}

onMounted(() => {
  const loggedIn = route.query?.loggedIn

  if (loggedIn) {
    useNuxtApp().$toast["success"](
      `<b>WELCOME TO ATLAS BEACH CLUB!</b>\n<span>SEASIDE LUXURY AWAITS</span>`
    )
  }
  window.addEventListener("scroll", handleScroll)
  setTimeout(() => {
    store.loader = false
  }, 1500)
})

watchEffect(() => {
  changeTheme()
})
</script>
