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
})

const clickCard = (data: any) => {
  const dataModal = {
    img: data.img,
    title: data.title,
    date: data.label,
    place: data.content.place,
    type: data.content.type || "single-date",
    events: data.content.events,
    description: data.content.description,
    buttonText: data.content.button?.text,
    buttonLink: data.content.button?.link,
  }

  selectedData.value = dataModal
  open()
}
</script>

<template>
  <section class="sc-whatson-event-list">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
