<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const [target, anim] = useScrollAnim()
const isSubmiting = ref(false)

definePageMeta({
  layout: "reservation",
})

// ==================== DEFINE FUNCTION ====================
const handleSubmit = async () => {
  console.log("submit")
}

// ==================== DEFINE FUNCTION ====================
</script>

<template>
  <section class="sc-reservation-landing sc-reservation-confirm" ref="target">
    <div class="container-fluid">
      <div :class="anim(1)">
        <AntiButton variant="link" link="/account/membership/subscribe">
          <i class="air ai-chevron-left" />
          <span class="ml-2">Back</span>
        </AntiButton>
      </div>
      <div class="row">
        <div class="col-lg-6">
          <h1 :class="['reservation-title', anim(1)]">CONFIRM YOUR PURCHASE</h1>
        </div>
      </div>
      <div class="row">
        <div class="offset-lg-1 col-lg-5 order-md-last position-relative">
          <div class="subscribe-summary bg-white" :class="anim(2)">
            <h6 class="text-uppercase">Summary</h6>
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h6 class="font-weight-normal text-uppercase mb-0">
                  Poseidon Package
                </h6>
                <p class="mb-0 font-size-14px">Weekly</p>
              </div>
              <div>
                <h6 class="text-uppercase">IDR 1.600.000</h6>
              </div>
            </div>
            <div class="d-flex justify-content-between">
              <h6 class="font-weight-normal text-uppercase">Total</h6>
              <h5 class="text-secondary">IDR 1.600.000</h5>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="my-3" :class="anim(4)">
            <h5 class="text-uppercase">Your Purchase</h5>
            <div class="d-flex mb-3">
              <img
                src="/img/membership/img_membership-atlantis.jpg"
                class="subscribe-thumbnail"
                alt="thumbnail"
              />
              <div class="ml-3">
                <p class="text-uppercase mb-0">Weekly</p>
                <h5 class="text-uppercase">Atlantis Package</h5>
              </div>
            </div>
            <div class="d-flex">
              <img
                :src="`/img/reservation/img_reservation-time.svg`"
                alt="calendar"
                class="img-fluid mr-1"
              />
              <p class="mb-0">VALID UNTIL: 27 DECEMBER 2023</p>
            </div>
          </div>
          <div :class="['contact-details mb-4', anim(5)]">
            <h5 class="text-uppercase mb-3">CONTACT DETAILS</h5>

            <p class="mb-1 font-weight-bold">John Kaze</p>
            <p class="mb-0">+6289923213</p>
            <p class="mb-0">johnkaze@gmail.com</p>
            <p class="mb-0">Indonesian</p>
            <p>Notes: Lorem Ipsum Dolor</p>
          </div>
          <div class="mb-3" :class="[anim(9)]">
            <p class="mb-0">
              By proceeding to payment, I agree to
              <AntiButton variant="link" target="_blank" class="tnc-button">
                Atlas Beach Fest's Booking Terms and Conditions
              </AntiButton>
            </p>
          </div>
          <AntiButton
            variant="primary"
            :class-name="['btn-block mb-5', anim(10)]"
            @click="handleSubmit"
          >
            <span v-if="!isSubmiting">Proceed to Payment</span>
            <div v-if="isSubmiting" class="ai-spin-anim">
              <i class="ail ai-spinner-third" />
            </div>
          </AntiButton>
        </div>
      </div>
    </div>
  </section>
</template>
