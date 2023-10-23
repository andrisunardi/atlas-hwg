<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalEvents from "@/components/global/modal-events.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const { open, close } = useModal({
  component: ModalEvents,
  attrs: {
    onConfirm() {
      close()
    },
  },
  slots: {
    default: "<p>The content of the modal</p>",
  },
})

const clickCard = () => {
  open()
}
</script>
<template>
  <section class="sc-whatson-event-list py-3">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
