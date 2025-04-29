<script setup lang="ts">
import HotelModal from "@/components/global/modal-hotel.vue"
import { useModal } from "vue-final-modal"
// import HotelModal from "./components/HotelModal.vue"

import { dataLayer, formatPrice } from "~/utils/Utils"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const _controller = useHotel()

const { open, close } = useModal({
  component: HotelModal,
  attrs: computed(() => {
    return {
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

  _controller.clickHotel(data)
  open()
}
</script>

<template>
  <section class="sc-hotels-partners-list py-main">
    <div class="container">
      <div class="row">
        <div v-for="(item, i) in data.list" class="col-md-4" :key="i">
          <AntiCard
            :className="['card-hotel mb-3']"
            variant="overlay"
            :img="item.img"
            imgRatio="r-3-4"
            :title="item.title"
          >
            <div class="position-relative w-100">
              <h5>IDR{{ formatPrice(item.price, "IDR") }}</h5>
              <div v-if="data.type === 'hotel'" class="d-flex mb-3">
                <NuxtImg
                  loading="lazy"
                  src="/img/common/img_icon-people.svg"
                  alt="people"
                  class="img-fluid"
                />
                <p class="mb-0 ml-2 text-white">
                  Up for {{ item.max_capacity }} people
                </p>
              </div>
              <AntiButton
                variant="primary"
                className="btn-block"
                :onClick="() => clickCard(item)"
              >
                See Detail
              </AntiButton>
            </div>
          </AntiCard>
        </div>
      </div>
    </div>
  </section>
</template>
