<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const _home = useHome()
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
    <img :src="_home.announcement.image_url" class="img-fluid" alt="banner" />
    <div class="container">
      <h2>{{ _home.announcement.title }}</h2>
      <p>
        {{ _home.announcement.description }}
      </p>
      <AntiButton
        variant="primary"
        class-name="btn-block"
        @click="emit('confirm')"
        :link="_home.announcement.link"
      >
        {{ _home.announcement.button_name || "OK" }}
      </AntiButton>
    </div>
  </VueFinalModal>
</template>
