<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalEvents from "@/components/global/modal-events.vue"
import { dataLayer } from "@/utils/Utils"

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
  console.log("data", data)
  _controller.clickEvent(data)

  open()
  dataLayer({
    event: "click_event_detail",
    content_title: data.title,
    content_date: data.label,
  })
}
</script>

<template>
  <section class="sc-whatson-event-list">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
