<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "close"): void
}>()
</script>

<template>
  <VueFinalModal
    class="modal-membership-change"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper w-100 modal-md">
      <button class="btn btn-close" @click="emit('close')">
        <i class="ail ai-times" />
      </button>
      <h2 class="font-weight-bold text-secondary text-uppercase">
        Change Package
      </h2>
      <div class="subscribe-package active mb-3">
        <div class="menu-asset">
          <img
            src="/img/reservation/img_reservation-menu.png"
            class="img-fluid menu-gfx"
            alt="gfx"
          />
        </div>
        <div class="left d-flex align-items-center">
          <h2 class="text-uppercase mb-0">Poseidon Package</h2>
        </div>
        <div class="right">
          <AntiButton variant="outline-primary"> Change </AntiButton>
        </div>
      </div>
      <AntiButton variant="outline-primary" class-name="btn-block">
        Keep My Package
      </AntiButton>
    </div>
  </VueFinalModal>
</template>
