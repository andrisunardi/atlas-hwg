<script setup lang="ts">
// import { useModal } from "vue-final-modal"
// import ModalPromo from "@/components/global/modal-promo.vue"

import { dataLayer, outletLink } from "~/utils/Utils"

const router = useRouter()
const route = useRoute()

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const selectedData = ref(null)

// const { open, close } = useModal({
//   component: ModalPromo,
//   attrs: computed(() => {
//     return {
//       img: selectedData?.value?.img,
//       title: selectedData?.value?.title,
//       date: selectedData?.value?.date,
//       place: selectedData?.value?.place,
//       price: selectedData?.value?.price,
//       numberPeople: selectedData?.value?.numberPeople,
//       description: selectedData?.value?.description,
//       tnc: selectedData?.value?.tnc,
//       button: {
//         label: selectedData?.value?.button?.label || "Book Now",
//         link:
//           selectedData?.value?.button?.link ||
//           `/${outletLink(route.path)}/contact-us`,
//       },
//       onConfirm() {
//         close()
//       },
//     }
//   }),
// })

const clickCard = (data: any) => {
  dataLayer({
    event: "click_offer",
    content_title: data.title,
  })

  // meta
  dataLayer({
    event: "PageView_Offers_477594907087579",
    meta_event: "Pageview_Offer",
  })
  // tiktok
  dataLayer({
    event: "PageView_Offers_7246300868616716289",
    tiktok_trigger_event: "PageView",
  })

  // const dataModal = {
  //   img: data.img,
  //   title: data.title,
  //   date: data.content.date,
  //   place: data.content.place,
  //   price: data.content.price,
  //   numberPeople: data.content.numberPeople,
  //   description: data.content.description,
  //   tnc: data.content.tnc,
  //   button: {
  //     label: data.button.label,
  //     link: data.button.link,
  //   },
  // }
  // selectedData.value = dataModal
  // open()

  router.push(`/${outletLink(route.path)}/offers/${data.slug}`)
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
