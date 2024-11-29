<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalPromo from "@/components/global/modal-promo.vue"

const router = useRouter()

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const dataCover = data.args.data[0]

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
  slots: {
    default: "<p>The content of the modal</p>",
  },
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
  <section class="sc-offers-banner">
    <AntiCover
      :custom-heading="dataCover.customHeading"
      :variant="dataCover.variant"
      :breadcrumb="dataCover.breadcrumb"
      :img="dataCover.img"
      :imgMd="dataCover.imgMd"
      :imgHeight="dataCover.imgHeight"
      :imgOverlay="dataCover.imgOverlay"
      :video="dataCover.video"
      :videoMd="dataCover.videoMd"
      :title="dataCover.title"
      :titleLine1="dataCover.titleLine1"
      :titleLine2="dataCover.titleLine2"
      :titleLine3="dataCover.titleLine3"
      :titleClassName="dataCover.titleClassName"
      :text="dataCover.text"
      :textClassName="dataCover.textClassName"
      :label="dataCover.label"
      :labelClassName="dataCover.labelClassName"
      :contentMaxWidth="dataCover.contentMaxWidth"
      :containerClassName="dataCover.containerClassName"
      :children="dataCover.children"
      :scrollHint="dataCover.scrollHint"
      :scrollHintLink="dataCover.scrollHintLink"
      :scrollHintText="dataCover.scrollHintText"
      :contentPosition="data.args.variant"
      :theme="data.args.theme"
      :reveal-effect="dataCover.revealEffect"
    >
      <!-- <div class="overflow-hidden mt-4">
        <AntiButton variant="link-alt" size="lg" @click="clickCard(dataCover)">
          See Detail
        </AntiButton>
      </div> -->
    </AntiCover>
  </section>
</template>

<style></style>
