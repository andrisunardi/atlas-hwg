<template>
  <div>
    <NuxtLoadingIndicator />
    <GlobalLoader />
    <div :class="loaderState ? 'd-none' : ''">
      <GlobalNavbar :navbarAlt="false" />
      <slot />
      <GlobalFooter />
    </div>
  </div>
</template>

<script setup>
import GlobalNavbar from "@/components/global/navbar.vue"
import GlobalFooter from "@/components/global/footer.vue"
import GlobalLoader from "@/components/global/loader.vue"
// import initSmoothScrolling from "@/hooks/useSmoothScrolling"
import { useGlobalStore } from "@/store/global"

const route = useRoute()
const store = useGlobalStore()

const loaderState = computed(() => {
  return store.loader
})

onMounted(() => {
  const loggedIn = route.query?.login

  if (loggedIn) {
    useNuxtApp()?.$toast["success"](
      `<b>WELCOME TO ATLAS BEACH FEST!</b>\n<span>SEASIDE LUXURY AWAITS</span>`
    )
  }
  // window.addEventListener("scroll", handleScroll)
  setTimeout(() => {
    store.loader = false
  }, 1500)
})
</script>
