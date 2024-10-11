<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const { data } = defineProps<{
  data?: any
}>()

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
    <NuxtImg
      loading="lazy"
      :src="data.image_url"
      class="img-fluid"
      alt="banner"
    />
    <div class="container">
      <h2>{{ data.title }}</h2>
      <p>
        {{ data.description }}
      </p>
      <AntiButton
        variant="primary"
        class-name="btn-block"
        @click="emit('confirm')"
        :link="data.link"
      >
        {{ data.button_name || "OK" }}
      </AntiButton>
    </div>
  </VueFinalModal>
</template>
