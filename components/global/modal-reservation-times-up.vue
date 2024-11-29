<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "close"): void
}>()

const store = usePage()
const route = useRoute()

const isBeachClub = computed(() => route.path.includes("beach-club"))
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
        <h2 class="h1 text-uppercase">TIME’S UP</h2>
        <p>
          We released your seat. Please book or browse more information from
          home page.
        </p>
        <div class="row">
          <div class="col-12">
            <AntiButton
              variant="primary"
              class-name="btn-block mb-3"
              @click="emit('close')"
            >
              Book Again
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
