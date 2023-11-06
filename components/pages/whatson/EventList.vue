<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalEvents from "@/components/global/modal-events.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const selectedData = ref(null)

const { open, close } = useModal({
  component: ModalEvents,
  attrs: computed(() => {
    return {
      img: selectedData.value?.img,
      title: selectedData.value?.title,
      date: selectedData.value?.date,
      type: selectedData.value?.type,
      events: selectedData.value?.events,
      place: selectedData.value?.place,
      description: selectedData.value?.description,
      buttonText: selectedData.value?.buttonText,
      buttonLink: selectedData.value?.buttonLink,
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
  console.log("masuk")
  const dataModal = {
    img: data.img || "empty",
    title: data.title || "empty",
    date: data.label || "empty",
    place: data.content.place || "empty",
    type: data.content.type || "single-date",
    events: data.content.events || "empty",
    description: data.content.description || "empty",
    buttonText: data.content.button?.text || "empty",
    buttonLink: data.content.button?.link || "empty",
  }

  selectedData.value = dataModal
  open()
}
</script>

<template>
  <section class="sc-whatson-event-list py-3">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
