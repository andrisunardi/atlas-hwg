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
        ACCOUNT CODE
      </h2>
      <p>Show the code below to the receptionist</p>
    </div>
  </VueFinalModal>
</template>
