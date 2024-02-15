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
    class: `bd-dark`,
  },
})
onMounted(() => {
  document.documentElement.style.setProperty("--primary", "#EE9522")
  document.documentElement.style.setProperty("--secondary", "#ffffff")
  document.documentElement.style.setProperty("--modal-bg", "#000000")
  document.documentElement.style.setProperty("--cyan-light", "#1e1e1e")
  document.documentElement.style.setProperty("--bd-wrapper", "#1e1e1e")

  const getCookie = useCookie("outlet_id")
  getCookie.value = NIGHT_CLUB_OUTLET_ID
})
</script>

<style></style>
