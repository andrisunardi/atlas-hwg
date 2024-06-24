<template>
  <div>
    <NuxtLoadingIndicator />
    <!-- <GlobalLoader /> -->
    <div>
      <GlobalNavbar navbarAlt />
      <div class="container account-body">
        <div class="row row-0">
          <div class="col-md-3 col-body col-left py-5">
            <h1>ini kiri</h1>
          </div>
          <div class="col-md-9 col-right">
            <slot />
          </div>
        </div>
      </div>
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

import { dataLayer } from "@/utils/Utils"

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

onMounted(() => {
  window.addEventListener("scroll", handleScroll)

  document.querySelector("body").classList.remove("bd-dark")
  document.documentElement.style.setProperty("--primary", "#12C9D3")
  document.documentElement.style.setProperty("--secondary", "#374299")
  document.documentElement.style.setProperty("--modal-bg", "#ffffff")
  document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")

  setTimeout(() => {
    store.loader = false
  }, 1500)
})
</script>
