<template>
  <div>
    <NuxtLoadingIndicator />
    <GlobalLoader />
    <div :class="loaderState ? 'd-none' : ''">
      <GlobalNavbar />
      <slot />
      <GlobalFooter :outlet_id="BEACH_CLUB_OUTLET_ID" />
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
        <img src="/img/common/img_icon-wa.svg" class="img-fluid" alt="wa" />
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

const store = useGlobalStore()
const waScroll = ref(false)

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

onMounted(() => {
  // initSmoothScrolling()
  window.addEventListener("scroll", handleScroll)
  document.documentElement.style.setProperty("--primary", "#12C9D3")
  document.documentElement.style.setProperty("--secondary", "#374299")
  document.documentElement.style.setProperty("--modal-bg", "#ffffff")
  document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")

  const getCookie = useCookie("outlet_id")
  getCookie.value = BEACH_CLUB_OUTLET_ID

  setTimeout(() => {
    store.loader = false
  }, 1500)
})

const _page = usePage()
const _home = useHome()
const _event = useEvents()
const _section = useSection()
const _offer = useOffers()
const _menu = useMenu()

onBeforeMount(() => {
  _page.$reset()
  _home.$reset()
  _event.$reset()
  _section.$reset()
  _offer.$reset()
  _menu.$reset()
})
</script>
