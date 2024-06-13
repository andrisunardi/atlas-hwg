<template>
  <div>
    <NuxtLoadingIndicator />
    <NavbarReservation :navList="navList" path="/beach-club" />
    <div v-if="!isWarning">
      <slot />
    </div>
    <ModalsContainer />
  </div>
</template>

<script setup>
import { ModalsContainer, useModal } from "vue-final-modal"

import "swiper/css"
import "swiper/css/navigation"
import NavbarReservation from "@/components/global/navbar-reservation.vue"
import ModalWarning from "@/components/global/modal-reservation-warning.vue"

const navList = [
  {
    title: "Main",
    link: "/beach-club/",
  },
  {
    title: "FAQ",
    link: "/beach-club/faq",
  },
  {
    title: "Contact Us",
    link: "/beach-club/contact-us",
  },
]

const store = useReservation()
const router = useRouter()
const isWarning = ref(false)

const { open: openWarning, close: closeWarning } = useModal({
  component: ModalWarning,
  attrs: computed(() => {
    return {
      onFinish() {
        closeWarning()
        router.push("/super-club/reservation")
      },
      onContinue() {
        isWarning.value = false
        store.$reset()
        closeWarning()
      },
    }
  }),
})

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

  const isNotEmpty = store.isNotEmpty
  if (!isNotEmpty) getCookie.value = BEACH_CLUB_OUTLET_ID
  else if (getCookie.value !== store.reservation_id) {
    isWarning.value = true
    openWarning()
  }

  // update price
  store.updatePrice()
  store.resetFullscreen()
})
</script>

<style></style>
