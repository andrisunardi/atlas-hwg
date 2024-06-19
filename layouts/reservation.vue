<template>
  <div>
    <NuxtLoadingIndicator />
    <NavbarReservation :navList="navList" path="/" />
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
  { title: "Main", link: "/beach-club/" },
  { title: "FAQ", link: "/beach-club/faq" },
  { title: "Contact Us", link: "/beach-club/contact-us" },
]

const page = usePage()
const store = useReservation()
// const router = useRouter()
const isWarning = ref(false)
const isSuperClub = page.isSuperClub

const { open: openWarning, close: closeWarning } = useModal({
  component: ModalWarning,
  attrs: computed(() => {
    return {
      onFinish() {
        closeWarning()
        window.location.href = isSuperClub
          ? "/beach-club/reservation"
          : "/super-club/reservation"
      },
      onContinue() {
        isWarning.value = false
        store.$reset()
        closeWarning()
      },
    }
  }),
})

async function changeTheme() {
  const outlet_id = page.getOutletId
  const getCookie = useCookie("outlet_id")

  if (outlet_id === BEACH_CLUB_OUTLET_ID) {
    document.querySelector("body").classList.remove("bd-dark")
    document.querySelector("body").classList.remove("reservation")
    document.querySelector("body").classList.add("bd-reservation")
    document.documentElement.style.setProperty("--primary", "#12C9D3")
    document.documentElement.style.setProperty("--secondary", "#374299")
    document.documentElement.style.setProperty("--modal-bg", "#ffffff")
    document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")
    document.documentElement.style.setProperty("--bd-wrapper", "#ffffff")
    getCookie.value = BEACH_CLUB_OUTLET_ID
  } else {
    document.querySelector("body").classList.remove("bd-reservation")
    document.querySelector("body").classList.add("bd-dark")
    document.querySelector("body").classList.add("reservation")
    document.documentElement.style.setProperty("--primary", "#EE9522")
    document.documentElement.style.setProperty("--secondary", "#EE9522")
    document.documentElement.style.setProperty("--modal-bg", "#000000")
    document.documentElement.style.setProperty("--cyan-light", "#1e1e1e")
    document.documentElement.style.setProperty("--bd-wrapper", "#121212")
    getCookie.value = NIGHT_CLUB_OUTLET_ID
  }

  const isNotEmpty = store.isNotEmpty

  if (isNotEmpty && store.reservation_id !== page.getOutletId) {
    isWarning.value = true
    setTimeout(() => {
      openWarning()
    }, 500)
  }

  store.updatePrice()
  store.resetFullscreen()
}

watchEffect(() => {
  changeTheme()
})
</script>

<style></style>
