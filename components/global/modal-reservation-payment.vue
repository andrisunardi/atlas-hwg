<script setup lang="ts">
// import { VueToggles } from "vue-toggles"
import { VueFinalModal, useModal } from "vue-final-modal"

import ModalCC from "@/components/global/modal-reservation-cc.vue"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const { open: openCC, close: closeCC } = useModal({
  component: ModalCC,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeCC()
      },
    }
  }),
})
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
        <h2 class="h1 modal-title mb-3">
          CHOOSE <br />
          PAYMENT METHOD
        </h2>
        <nuxt-link href="/">
          <div class="login-info">
            <p class="mb-0">
              <nuxt-link class="text-login"> Login Now </nuxt-link>
              to pay with Holydollars and gain points from reservations & get
              rewards from merch to FREE drinks!
            </p>
          </div>
        </nuxt-link>
        <div class="method-group">
          <div class="method-list-wrapper">
            <h5 class="mb-3">DEFAULT PAYMENT METHOD</h5>
            <div class="default-method">
              <div class="payment-body">
                <div class="col-left">
                  <NuxtImg
                    loading="lazy"
                    src="/img/reservation/icon/payment.svg"
                    class="img-fluid"
                    alt="payment"
                  />
                  <div class="ml-3">
                    <h6 class="mb-0">Holy Dollar</h6>
                    <p class="mb-0 font-size-14px">Balance: 5.000.000</p>
                  </div>
                </div>
                <div class="col-right">
                  <!-- give active class for selected state -->
                  <div class="select active" />
                </div>
              </div>
              <div class="cashback-wrapper">
                <div>
                  <p class="mb-0 font-size-14px text-muted">Use Cashback</p>
                  <p class="mb-0 font-size-14px">Available Cashback: 500.000</p>
                </div>
                <!-- <VueToggles :width="50" checkedBg="#12C9D3" /> -->
              </div>
            </div>
          </div>
          <div class="method-list-wrapper">
            <h5 class="mb-3 text-uppercase">OTHER PAYMENT METHOD</h5>
            <ul class="method-list">
              <li class="method-item">
                <NuxtImg
                  loading="lazy"
                  src="/img/reservation/logo/qris.png"
                  alt="Qris"
                  class="img-fluid"
                />
                <h6 class="mb-0">QRIS</h6>
              </li>
              <li class="method-item" @click="openCC">
                <NuxtImg
                  loading="lazy"
                  src="/img/reservation/logo/cc.png"
                  alt="cc"
                  class="img-fluid"
                />
                <h6 class="mb-0">Credit Card</h6>
              </li>
            </ul>
          </div>
          <div class="method-list-wrapper">
            <h5 class="mb-3 text-uppercase">Bank Transfer</h5>
            <ul class="method-list">
              <li class="method-item">
                <NuxtImg
                  loading="lazy"
                  src="/img/reservation/logo/bni.png"
                  alt="Bni"
                  class="img-fluid"
                />
                <h6 class="mb-0">BNI</h6>
              </li>
              <li class="method-item">
                <NuxtImg
                  loading="lazy"
                  src="/img/reservation/logo/bri.png"
                  alt="Bri"
                  class="img-fluid"
                />
                <h6 class="mb-0">BRI</h6>
              </li>
            </ul>
          </div>
          <div class="method-list-wrapper">
            <h5 class="mb-3 text-uppercase">Bank Transfer</h5>
            <ul class="method-list">
              <li class="method-item">
                <NuxtImg
                  loading="lazy"
                  src="/img/reservation/logo/bni.png"
                  alt="Bni"
                  class="img-fluid"
                />
                <h6 class="mb-0">BNI</h6>
              </li>
              <li class="method-item">
                <NuxtImg
                  loading="lazy"
                  src="/img/reservation/logo/bri.png"
                  alt="Bri"
                  class="img-fluid"
                />
                <h6 class="mb-0">BRI</h6>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
