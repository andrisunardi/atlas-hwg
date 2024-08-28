<template>
  <div>
    <NuxtLoadingIndicator />
    <NavbarReservation path="/" />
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

onMounted(() => {
  const page = usePage()
  const outlet_id = page.getOutletId
  if (outlet_id === BEACH_CLUB_OUTLET_ID) {
    document.querySelector("body").classList.add("bd-reservation")
  }


  const isNotEmpty = store.isNotEmpty

  if (isNotEmpty && store.reservation_id !== page.getOutletId) {
    isWarning.value = true
    setTimeout(() => {
      openWarning()
    }, 500)
  }

})

onBeforeUnmount(() => {
  document.querySelector("body").classList.remove("bd-reservation")
})
</script>
