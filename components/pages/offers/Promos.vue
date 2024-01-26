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
  dataLayer({ event: "click_offers", content_title: data.title })
  if (!data.link) {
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
  } else {
    router.push({ path: data.link })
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
