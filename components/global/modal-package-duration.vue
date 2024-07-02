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
        CHOOSE YOUR <br />
        SUBSCRIBE DURATION
      </h2>
      <ul class="duration-list">
        <li v-for="(item, i) in [...Array(4)]" :key="i">
          <AntiButton variant="outline-primary" class-name="btn-block mb-1">
            <div class="d-flex justify-content-between">
              <span>Weekly</span>
              <span>IDR 1.100.000</span>
            </div>
          </AntiButton>
        </li>
      </ul>
    </div>
  </VueFinalModal>
</template>
