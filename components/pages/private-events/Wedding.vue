<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalExperience from "@/components/global/modal-experience.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

type LVL3Display = {
  image_url: string
  name: string
  price: number
  maximum_capacity: number
  capacity: number
  benefits: [string]
}

const _controller = useSection()

const getLVL3Data = ref<LVL3Display | null>(null)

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
})

watch(
  () => route.hash,
  (val) => {
    if (val === "#private-room") {
      _controller.clickSection({
        img: getLVL3Data.value.image_url,
        title: getLVL3Data.value.name,
        price: getLVL3Data.value.price,
        capacity: getLVL3Data.value.maximum_capacity,
        numberPeople: getLVL3Data.value.maximum_capacity,
        inclusions: getLVL3Data.value.benefits,
        button: {
          label: "Book Now",
          link: "https://wa.me/6281119171168",
        },
      })
      open()
    }
  }
)

onMounted(async () => {
  if (route.hash === "#private-room") {
    router.push("/super-club/vip-private-bookings")
  }
  if (!getLVL3Data.value) {
    const fetchData = await _controller.getLVL3()
    console.log("fetchData", fetchData)
    getLVL3Data.value = fetchData
  }
})
</script>
<template>
  <section class="sc-privateevents-wedding">
    <SectionCover v-bind="data" />
  </section>
</template>

<style></style>
