<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalPromo from "@/components/global/modal-promo.vue"

import { dataLayer } from "@/utils/Utils"

const router = useRouter()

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
      button: {
        label: "Book Now",
        link: "/beach-club/contact-us",
      },
      onConfirm() {
        close()
      },
    }
  }),
})
const clickCard = (data: any) => {
  dataLayer({
    event: "click_offer",
    content_title: data.title,
  })

  if (data.link) {
    router.push(data.link)
  } else {
    const dataModal = {
      img: data.img,
      title: data.title,
      date: data.content.date,
      place: data.content.place,
      price: data.content.price,
      numberPeople: data.content.numberPeople,
      description: data.content.description,
      tnc: data.content.tnc,
    }
    selectedData.value = dataModal
    open()
  }
}
</script>

<template>
  <section class="sc-offers-promos">
    <SectionGeneral
      v-bind="data"
      :onClick="clickCard"
      :viewDataLayer="
        () => dataLayer({ event: 'view_offers', content_title: data.title })
      "
    />
  </section>
</template>

<style></style>
