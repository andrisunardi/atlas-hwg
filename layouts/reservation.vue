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
</script>

<style></style>
