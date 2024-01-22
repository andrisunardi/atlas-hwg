<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalEvents from "@/components/global/modal-events.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const _controller = useEvents()

const { open, close } = useModal({
  component: ModalEvents,
  attrs: computed(() => {
    return {
      onConfirm() {
        close()
      },
    }
  }),
})

const clickCard = (data: any) => {
  _controller.clickEvent(data)

  open()
}
</script>

<template>
  <section class="sc-whatson-event-list">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
