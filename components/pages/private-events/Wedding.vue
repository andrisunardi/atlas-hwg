<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalExperience from "@/components/global/modal-experience.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const route = useRoute()
const router = useRouter()

const { open, close } = useModal({
  component: ModalExperience,
  attrs: computed(() => {
    return {
      img: "/img/private-events/super-club/img_private-events-private-detail.jpg",
      title: "Private Room",
      price: 30000000,
      numberPeople: "50",
      inclusions: [
        "Personal butler and assistant",
        "Choice for karaoke/DJ",
        "Private bar",
        "Free valet service for 3 vehicles",
        "Exclusive bottle packages",
      ],
      onConfirm() {
        close()
        router.push("/super-club/vip-private-bookings")
      },
    }
  }),
})

watch(
  () => route.hash,
  (val) => {
    if (val === "#private-room") open()
  }
)
</script>
<template>
  <section class="sc-privateevents-wedding">
    <SectionCover v-bind="data" />
  </section>
</template>

<style></style>
