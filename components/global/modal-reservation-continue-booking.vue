<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "close"): void
  (e: "continue"): void
  (e: "reset"): void
}>()

const store = usePage()
const route = useRoute()

const targetTime = ref(30)
const timeLeft = ref(targetTime.value)

const isBeachClub = computed(() => route.path.includes("beach-club"))

const startCountdown = () => {
  const interval = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--
    } else {
      clearInterval(interval)
      emit("reset")
    }
  }, 1000)
}

onMounted(() => {
  startCountdown()
})
</script>

<template>
  <VueFinalModal
    :click-to-close="false"
    class="modal modal-continue-booking"
    content-class="modal-wrapper position-relative modal-sm mx-3"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-lg">
      <div class="container">
        <h2 class="h1 text-uppercase">
          STILL THERE? <br />
          YOUR SEAT IS EYED BY MANY!
        </h2>
        <p>
          One last chance to secure your seat. Finish booking or we will
          <b class="text-black">release the seat in {{ timeLeft }}s.</b>
        </p>
        <div class="row">
          <div class="col-12">
            <AntiButton
              variant="primary"
              class-name="btn-block mb-3"
              @click="emit('close')"
            >
              Continue Booking
            </AntiButton>
          </div>
          <div class="col-12">
            <AntiButton
              variant=""
              class-name="btn-block text-dark py-0"
              :link="isBeachClub ? '/beach-club' : '/super-club'"
            >
              Go to Home
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
