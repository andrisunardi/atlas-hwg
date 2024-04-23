<template>
  <div>
    <NuxtLoadingIndicator />
    <GlobalLoader />
    <div :class="loaderState ? 'd-none' : ''">
      <GlobalNavbar />
      <slot />
      <GlobalFooter :outlet_id="NIGHT_CLUB_OUTLET_ID" />
      <AntiButton
        variant="link"
        :class="['btn btn-whatsapp', waScroll ? 'show' : '']"
        link="https://wa.me/6281119171168"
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

useHead({
  bodyAttrs: {
    class: `bd-dark`,
  },
})

onMounted(() => {
  // initSmoothScrolling()
  window.addEventListener("scroll", handleScroll)
  document.documentElement.style.setProperty("--primary", "#EE9522")
  document.documentElement.style.setProperty("--secondary", "#ffffff")
  document.documentElement.style.setProperty("--modal-bg", "#000000")
  document.documentElement.style.setProperty("--cyan-light", "#1e1e1e")

  const getCookie = useCookie("outlet_id")
  getCookie.value = NIGHT_CLUB_OUTLET_ID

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
