<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalEvents from "@/components/global/modal-events.vue"
import { dataLayer, eventLink, outletLink } from "@/utils/Utils"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const router = useRouter()
const route = useRoute()

const _controller = useEvents()

const outlet_id = useCookie<number>("outlet_id").value

// const { open, close } = useModal({
//   component: ModalEvents,
//   attrs: computed(() => {
//     return {
//       onConfirm() {
//         close()
//       },
//     }
//   }),
// })

const clickCard = (data: any) => {
  _controller.clickEvent(data)

  router.push(`/${outletLink(route.path)}${eventLink(data.title, data.id)}`)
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
