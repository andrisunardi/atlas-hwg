<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalPromo from "@/components/global/modal-promo.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const selectedData = ref(null)

const { open, close } = useModal({
  component: ModalPromo,
  attrs: computed(() => {
    return {
      img: selectedData?.value?.img,
      title: selectedData?.value?.title,
      date: selectedData?.value?.date,
      place: selectedData?.value?.place,
      price: selectedData?.value?.price,
      numberPeople: selectedData?.value?.numberPeople,
      description: selectedData?.value?.description,
      tnc: selectedData?.value?.tnc,
      onConfirm() {
        close()
      },
    }
  }),
  slots: {
    default: "<p>The content of the modal</p>",
  },
})

const clickCard = (data: any) => {
  const dataModal = {
    img: data.img || "empty",
    title: data.title || "empty",
    date: data.content.date || "empty",
    place: data.content.place || "empty",
    price: data.content.price || "empty",
    numberPeople: data.content.numberPeople || "empty",
    description: data.content.description || "empty",
    tnc: data.content.tnc || "empty",
  }
  selectedData.value = dataModal
  open()
}
</script>
<template>
  <section class="sc-offers-promos py-5">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
