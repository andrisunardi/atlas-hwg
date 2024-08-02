<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const { data, selectedPackage } = defineProps(["data", "selectedPackage"])

const emit = defineEmits<{
  (e: "close"): void
}>()

const _membership = useMembership()

const selectButton = (item: any) => {
  dataLayer({
    event: "choose_subscribe_duration",
    content_variant: selectedPackage,
    content_duration: item.duration_text,
    value: item.price,
  })
  _membership.handleSelectDuration(item)
  emit("close")
}
</script>

<template>
  <VueFinalModal
    class="modal-membership-change"
    content-class="modal center"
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
      <ul v-if="data" class="duration-list">
        <li v-for="item in data" :key="item.id">
          <AntiButton
            variant="outline-primary"
            class-name="btn-block mb-1"
            @click="selectButton(item)"
          >
            <div class="d-flex justify-content-between">
              <span>{{ item.duration_text }}</span>
              <span>IDR{{ formatPrice(item.price) }}</span>
            </div>
          </AntiButton>
        </li>
      </ul>
    </div>
  </VueFinalModal>
</template>
