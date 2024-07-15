<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "close"): void
}>()

const _membership = useMembership()

const listPrice = [
  { id: 0, type: "Weekly", price: "1000000" },
  { id: 1, type: "Monthly", price: "3500000" },
  { id: 2, type: "Quarterly", price: "7100000" },
  { id: 3, type: "Annualy", price: "19000000" },
]

const selectButton = (item: any) => {
  _membership.handleSelectDuration(item)
  emit("close")
}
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
        <li v-for="(item, i) in listPrice" :key="i">
          <AntiButton
            variant="outline-primary"
            class-name="btn-block mb-1"
            @click="selectButton(item)"
          >
            <div class="d-flex justify-content-between">
              <span>{{ item.type }}</span>
              <span>IDR{{ formatPrice(item.price) }}</span>
            </div>
          </AntiButton>
        </li>
      </ul>
    </div>
  </VueFinalModal>
</template>
