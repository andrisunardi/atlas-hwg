<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalPromo from "@/components/global/modal-promo.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const { open, close } = useModal({
  component: ModalPromo,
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
  console.log("r-316-499")
  open()
}
</script>
<template>
  <section class="sc-offers-promos">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
