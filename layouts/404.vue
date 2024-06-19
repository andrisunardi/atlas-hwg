<template>
  <div>
    <NuxtLoadingIndicator />
    <GlobalLoader />
    <div :class="loaderState ? 'd-none' : ''">
      <GlobalNavbar />
      <slot />
      <GlobalFooter />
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

const loaderState = computed(() => {
  return store.loader
})

async function changeTheme() {
  const page = usePage()
  const outlet_id = page.getOutletId

  if (outlet_id === BEACH_CLUB_OUTLET_ID) {
    document.querySelector("body").classList.remove("bd-dark")
    document.documentElement.style.setProperty("--primary", "#12C9D3")
    document.documentElement.style.setProperty("--secondary", "#374299")
    document.documentElement.style.setProperty("--modal-bg", "#ffffff")
    document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")
  } else {
    document.querySelector("body").classList.add("bd-dark")
    document.documentElement.style.setProperty("--primary", "#EE9522")
    document.documentElement.style.setProperty("--secondary", "#ffffff")
    document.documentElement.style.setProperty("--modal-bg", "#000000")
    document.documentElement.style.setProperty("--cyan-light", "#1e1e1e")
  }
}

onMounted(() => {
  setTimeout(() => {
    store.loader = false
  }, 1500)
})

watchEffect(() => {
  changeTheme()
})
</script>
