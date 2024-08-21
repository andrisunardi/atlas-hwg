<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const { img } = defineProps(["img"])

const emit = defineEmits<{
  (e: "close"): void
}>()
</script>

<template>
  <VueFinalModal
    class="modal modal-membership full"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper w-100">
      <div class="voucher-header mb-4">
        <div class="position-relative w-100">
          <h3 class="mb-0 text-uppercase text-secondary membership-title">
            VENUE LAYOUT
          </h3>
          <button class="btn btn-close" @click="emit('close')">
            <i class="ail ai-times" />
          </button>
        </div>
      </div>
      <AntiImage :src="img" alt="Layout" class-name="img-fluid mb-4" />
      <AntiButton
        variant="outline-primary"
        class-name="d-md-none"
        :link="img"
        target="_blank"
      >
        Open Image in fullscreen
      </AntiButton>
    </div>
  </VueFinalModal>
</template>
