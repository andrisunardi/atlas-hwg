<script setup lang="ts">
import HotelModal from "@/components/global/modal-hotel.vue"
import { useModal } from "vue-final-modal"
// import HotelModal from "./components/HotelModal.vue"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const selectedData = ref(null)

const { open, close } = useModal({
  component: HotelModal,
  attrs: computed(() => {
    return {
      img: selectedData?.value?.img || "empty",
      title: selectedData?.value?.title || "empty",
      price: selectedData?.value?.price || "empty",
      inclusions: selectedData?.value?.inclusions || "empty",
      benefits: selectedData?.value?.benefits || "empty",
      onConfirm() {
        close()
      },
    }
  }),
})

const clickCard = (data: any) => {
  window.dataLayer?.push({
    event: "click_hotel_partner",
    content_title: data.title,
    content_price: data.price,
  })

  const dataModal = {
    img: data.img || "empty",
    title: data.title || "empty",
    price: data.price || "empty",
    inclusions: data.inclusions || "empty",
    benefits: data.benefits || "empty",
  }
  selectedData.value = dataModal
  open()
}
</script>

<template>
  <section class="sc-hotels-partners-list py-main">
    <div class="container">
      <div class="row">
        <div v-for="(item, i) in data.list" class="col-md-4" :key="i">
          <AntiCard
            :className="['card-hotel']"
            variant="overlay"
            :img="item.img"
            imgRatio="r-3-4"
            :title="item.title"
          >
            <h5>{{ item.price }}</h5>
            <div v-if="data.type === 'hotel'" class="d-flex mb-3">
              <img
                src="/img/common/img_icon-people.svg"
                alt="people"
                class="img-fluid"
              />
              <p class="mb-0 ml-2">
                Perfect for {{ item.numberPeople }} people
              </p>
            </div>
            <AntiButton
              variant="primary"
              className="btn-block"
              :onClick="() => clickCard(item)"
            >
              See Detail
            </AntiButton>
          </AntiCard>
        </div>
      </div>
    </div>
  </section>
</template>
