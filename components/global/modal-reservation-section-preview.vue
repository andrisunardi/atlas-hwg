<script setup lang="ts">
import { VueFinalModal, useModal } from "vue-final-modal"
import ModalAge from "@/components/global/modal-reservation-age.vue"

const emit = defineEmits(["confirm", "close"])

const { data } = defineProps<{
  data: any
}>()

const tempSection = ref({})
const { open: openTable, close: closeTable } = useModal({
  component: ModalAge,
  attrs: computed(() => {
    return {
      onClose() {
        closeTable()
      },
      onConfirm() {
        closeTable()
        emit(
          "confirm",
          tempSection.value.category,
          tempSection.value.selectedPrice
        )
      },
    }
  }),
})

const selectTime = (category: any, selectedPrice: any) => {
  if (data.with_kids) {
    emit("confirm", category, selectedPrice)
  } else {
    tempSection.value = { category, selectedPrice }
    openTable()
  }
}

console.log("data", data)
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
