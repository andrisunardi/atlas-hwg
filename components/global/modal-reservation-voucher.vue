<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()
</script>

<template>
  <VueFinalModal
    class="modal-reservation"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper modal-lg">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('confirm')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="container">
        <h2 class="h1 modal-title mb-3">Use Voucher</h2>
        <ul class="voucher-list">
          <li v-for="(item, i) in [...Array(8)]" class="voucher-item" :key="i">
            <div class="col-left">
              <AntiRatioImage
                src="/img/reservation/img_reservation-voucher.jpg"
                ratio="r-1-1"
                ratio-class-name="img-fluid"
                alt="voucher"
                fill
              />
            </div>
            <div class="col-right">
              <h5 class="mb-0">Disc 10% up to IDR 100,000</h5>
              <p class="text-muted mb-4">Valid until: 31 July 2024</p>
              <AntiButton variant="link">View Details</AntiButton>
            </div>
          </li>
        </ul>

        <!-- ********** If the voucher is empty ********** -->
        <!-- <div class="voucher-empty">
          <AntiImage
            src="/img/reservation/img_reservation-voucher-empty.png"
            class-name="img-fluid"
            alt="empty"
          />
          <h4>Oopss, it’s empty!</h4>
          <p class="text-muted">
            Looks like you don’t have any voucher yet.<br />Get one by redeeming
            points in FLY HWG App.
          </p>
        </div> -->
        <!-- ********** If the voucher is empty ********** -->
      </div>
    </div>
  </VueFinalModal>
</template>
