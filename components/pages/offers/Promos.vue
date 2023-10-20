<script setup lang="ts">
import { useModal } from "vue-final-modal"

import data from "@/components/data/offers/Promos.json"
import ModalPromo from "@/components/global/modal-promo.vue"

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
  open()
}
</script>
<template>
  <section class="sc-offers-promos py-main">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
