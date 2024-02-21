<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits(["confirm", "close"])

const { data } = defineProps<{
  data: any
}>()

const selectTime = (category: any, selectedPrice: any) => {
  emit("confirm", category, selectedPrice)
}
</script>

<template>
  <VueFinalModal
    class="modal-reservation modal-second"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-table modal-sm py-0">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('close')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <CardSection :data="data" @select="selectTime" />
    </div>
  </VueFinalModal>
</template>
