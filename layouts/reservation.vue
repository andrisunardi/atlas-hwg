<template>
  <div>
    <NuxtLoadingIndicator />
    <NavbarReservation />
    <slot />
    <ModalsContainer />
  </div>
</template>

<script setup>
import { ModalsContainer } from "vue-final-modal"

import "swiper/css"
import "swiper/css/navigation"
import NavbarReservation from "@/components/global/navbar-reservation.vue"
// import GlobalFooter from "@/components/global/footer.vue"

useHead({
  bodyAttrs: {
    class: `bd-reservation`,
  },
})
onMounted(() => {
  document.documentElement.style.setProperty("--primary", "#12C9D3")
  document.documentElement.style.setProperty("--secondary", "#374299")
  document.documentElement.style.setProperty("--modal-bg", "#ffffff")
  document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")
  document.documentElement.style.setProperty("--bd-wrapper", "#ffffff")

  const getCookie = useCookie("outlet_id")
  getCookie.value = BEACH_CLUB_OUTLET_ID
})
</script>

<style></style>
