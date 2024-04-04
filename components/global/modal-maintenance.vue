<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()
</script>

<template>
  <VueFinalModal
    class="modal modal-maintenance"
    content-class="modal-wrapper position-relative modal-sm"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="close small">
      <AntiButton variant="" @click="emit('confirm')">
        <i class="ail ai-times" />
      </AntiButton>
    </div>
    <img
      src="/img/home/img_home-maintenance.jpg"
      class="img-fluid"
      alt="banner"
    />
    <div class="container">
      <h2>sliding pool AREA is under maintenance</h2>
      <p>
        We apologize for the inconvenience and any disruption it may have
        caused.
      </p>
      <AntiButton
        variant="primary"
        class-name="btn-block"
        @click="emit('confirm')"
      >
        OK
      </AntiButton>
    </div>
  </VueFinalModal>
</template>
