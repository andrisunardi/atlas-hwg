<script setup lang="ts">
import { useModal } from "vue-final-modal"
import HotelModal from "@/components/global/hotel-modal.vue"
// import HotelModal from "./components/HotelModal.vue"

const { open, close } = useModal({
  component: HotelModal,
  attrs: {
    onConfirm() {
      close()
    },
  },
})
</script>

<template>
  <section class="sc-hotels-partners-list py-main">
    <div class="container">
      <div class="row">
        <div v-for="(item, i) in [...Array(3)]" class="col-md-4" :key="i">
          <AntiCard
            :className="['card-hotel']"
            variant="overlay"
            img="/img/hotelspartners/img_hotelspartners-dummy-1.jpg"
            imgRatio="r-3-4"
            title="ALOFT BALI SEMINYAK"
          >
            <h5>IDR9.500.000</h5>
            <div class="d-flex mb-3">
              <img
                src="/img/common/img_icon-people.svg"
                alt="people"
                class="img-fluid"
              />
              <p class="mb-0 ml-2">Perfect for 4 people</p>
            </div>
            <AntiButton variant="primary" className="btn-block" :onClick="open">
              See Detail
            </AntiButton>
          </AntiCard>
        </div>
      </div>
    </div>
  </section>
</template>
