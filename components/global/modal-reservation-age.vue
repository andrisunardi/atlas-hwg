<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const statusList = [
  {
    title: "On Hold",
    type: "on-hold",
  },
  {
    title: "Sold Out",
    type: "sold-out",
  },
  {
    title: "Selected",
    type: "selected",
  },
]
</script>

<template>
  <VueFinalModal
    class="modal-reservation modal-second"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-table modal-sm">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('confirm')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="container">
        <h2 class="h1 text-uppercase text-secondary">
          This section is <br />
          intended for age <br />
          18 AND above
        </h2>
        <p>Are you sure you want to choose this section?</p>
        <div class="row">
          <div class="col-6">
            <AntiButton variant="outline-primary" class-name="btn-block">
              Cancel
            </AntiButton>
          </div>
          <div class="col-6">
            <AntiButton variant="primary" class-name="btn-block">
              Yes
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
