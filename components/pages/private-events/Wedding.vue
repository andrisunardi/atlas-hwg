<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalExperience from "@/components/global/modal-experience.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const _controller = useSection()

const route = useRoute()
const router = useRouter()

const { open, close } = useModal({
  component: ModalExperience,
  attrs: computed(() => {
    return {
      onConfirm() {
        close()
        router.push("/super-club/vip-private-bookings")
      },
    }
  }),
  // slots: {
  //   default: "<p>And many more...</p>",
  // },
})

watch(
  () => route.hash,
  (val) => {
    if (val === "#private-room") {
      _controller.clickSection({
        img: "/img/private-events/super-club/img_private-events-private-detail.jpg",
        title: "LVL3 PRIVATE SPACE",
        price: 30000000,
        capacity: 50,
        numberPeople: 50,
        inclusions: [
          "Perfect for 50 pax",
          "Choice for Karaoke / DJ",
          "Personal butler and assistant",
          "Free valet service for 3 vehicles",
          "Private bar",
          "Wi-fi connection",
          "Exclusive bottle packages",
          "Secret dining table",
          "Premium private room",
          "Private toilet access",
        ],
      })

      open()
    }
  }
)

onMounted(() => {
  if (route.hash === "#private-room") {
    router.push("/super-club/vip-private-bookings")
  }
})
</script>
<template>
  <section class="sc-privateevents-wedding">
    <SectionCover v-bind="data" />
  </section>
</template>

<style></style>
