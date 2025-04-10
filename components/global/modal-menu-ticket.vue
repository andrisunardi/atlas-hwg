<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

import type { TicketContentDetail } from "~/models/Ticket"

const emit = defineEmits<{
  (e: "close"): void
  (e: "confirm"): void
}>()

const { data } = defineProps({
  data: {
    type: Object as PropType<TicketContentDetail>,
    required: true,
  },
})

const isLoading = ref(false)
</script>

<template>
  <VueFinalModal
    class="modal-menu-ticket"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-lg py-0">
      <div class="close alt">
        <AntiButton variant="" class-name="p-1" @click="emit('close')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="img-section">
        <AntiImage
          v-for="(item, i) in data?.menu?.menuImages"
          :key="i"
          ref="targetImg"
          class="menu-img"
          alt="Menu Image"
          format="webp"
          :loading="undefined"
          :preload="true"
          :src="item"
        />
      </div>
      <div v-if="isLoading" class="atlas-loading-wrapper">
        <div class="atlas-loading">
          <img
            src="/img/navbar/img_navbar-primary.svg"
            class="img-fluid img-loading"
            alt="logo"
          />
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
