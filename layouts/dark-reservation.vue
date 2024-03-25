<template>
  <div>
    <NuxtLoadingIndicator />
    <NavbarReservation :navList="navList" path="/super-club" />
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
// import GlobalFooter from "@/components/global/footer.vue"

const navList = [
  { title: "Main", link: "/super-club/" },
  { title: "FAQ", link: "/super-club/faq" },
  { title: "Contact Us", link: "/super-club/contact-us" },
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
        router.push("/beach-club/reservation")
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
    class: `bd-dark reservation`,
  },
})
onMounted(() => {
  document.documentElement.style.setProperty("--primary", "#EE9522")
  document.documentElement.style.setProperty("--secondary", "#EE9522")
  document.documentElement.style.setProperty("--modal-bg", "#000000")
  document.documentElement.style.setProperty("--cyan-light", "#1e1e1e")
  document.documentElement.style.setProperty("--bd-wrapper", "#121212")

  const getCookie = useCookie("outlet_id")
  getCookie.value = NIGHT_CLUB_OUTLET_ID

  const isNotEmpty = store.isNotEmpty
  if (!isNotEmpty) getCookie.value = NIGHT_CLUB_OUTLET_ID
  else if (getCookie.value !== store.reservation_id) {
    isWarning.value = true
    openWarning()
  }

  // update price
  store.updatePrice()
})
</script>

<style></style>
