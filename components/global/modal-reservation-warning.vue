<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "finish"): void
  (e: "continue"): void
}>()
</script>

<template>
  <VueFinalModal
    class="modal-reservation modal-second"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-table modal-sm">
      <div class="container">
        <h2 class="h1 text-uppercase text-secondary">Warning!</h2>
        <p>
          You have an unfinished booking in cart. Do you wish to continue? Your
          previous cart will be lost.
        </p>
        <div class="row">
          <div class="col-6">
            <AntiButton
              variant="outline-primary"
              class-name="btn-block text-nowrap"
              @click="emit('finish')"
            >
              Finish my booking
            </AntiButton>
          </div>
          <div class="col-6">
            <AntiButton
              variant="primary"
              class-name="btn-block"
              @click="emit('continue')"
            >
              Continue
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
