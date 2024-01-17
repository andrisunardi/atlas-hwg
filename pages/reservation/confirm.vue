<script setup>
import { VueToggles } from "vue-toggles"
import { useModal } from "vue-final-modal"

import ReservationStep from "@/components/global/reservation-step.vue"
import ModalVoucher from "@/components/global/modal-reservation-voucher.vue"
import ModalPayment from "@/components/global/modal-reservation-payment.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"

definePageMeta({
  layout: "reservation",
})

const [target, anim] = useScrollAnim()

const { open: openVoucher, close: closeVoucher } = useModal({
  component: ModalVoucher,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeVoucher()
      },
    }
  }),
})

const { open: openPayment, close: closePayment } = useModal({
  component: ModalPayment,
  attrs: computed(() => {
    return {
      onConfirm() {
        closePayment()
      },
    }
  }),
})
</script>

<template>
  <div>
    <section class="sc-reservation-landing sc-reservation-confirm" ref="target">
      <ReservationStep :active="1" :class="['d-md-none', anim(1)]" />
      <div class="container">
        <div class="row">
          <div class="col-lg-6">
            <h1 :class="['reservation-title', anim(1)]">
              CONFIRM YOUR BOOKING
            </h1>
            <p :class="anim(2)">
              Review your booking before you proceed to payment
            </p>
          </div>
          <div class="col-lg-6 position-relative">
            <ReservationStep
              :active="1"
              :class="['d-md-flex d-none', anim(3)]"
            />
          </div>
        </div>
        <div class="row">
          <div class="offset-lg-1 col-lg-5 order-md-last position-relative">
            <div :class="['booking-info', anim(4)]">
              <h6 class="booking-title mb-0">Your Booking</h6>
              <!-- ********** State when the booking isn't set yet ********** -->
              <!-- <p class="font-size-14px text-muted mb-0">
                  Your booking summary will show up here after you fill up your
                  visit plan
                </p> -->
              <!-- ********** State when the booking isn't set yet ********** -->
              <div class="booking-detail">
                <div class="booking-place-time py-3">
                  <div class="place-time-item">
                    <img
                      src="/img/reservation/img_reservation-location.svg"
                      alt="location"
                      class="img-fluid"
                    />
                    <p class="mb-0">Atlas Beach Club</p>
                  </div>
                  <div class="place-time-item">
                    <img
                      src="/img/reservation/img_reservation-calendar.svg"
                      alt="calendar"
                      class="img-fluid"
                    />
                    <p class="mb-0">Sun, 14 December 2023</p>
                  </div>
                </div>
                <div class="booking-list mb-3">
                  <div class="booking-item">
                    <div class="col-left w-100">
                      <AntiImage
                        src="/img/reservation/img_reservation-booking.jpg"
                        class-name="img-fluid"
                        alt="image"
                      />
                      <div class="body-wrapper w-100">
                        <p class="font-size-14px mb-1">
                          MID SECTION (FOR 4 PEOPLE)
                        </p>
                        <h5 class="mb-1">Regular B (MS-14)</h5>
                        <h5 class="mb-1">Silver Package</h5>
                        <div class="w-100 d-flex justify-content-between">
                          <p class="font-size-14px mb-0 d-md-none">
                            IDR4.000.000
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="d-flex w-100 justify-content-between">
                    <p class="font-size-14px mb-0">x1</p>
                    <p class="font-size-18px mb-0">IDR4.000.000</p>
                  </div>
                </div>
                <div class="booking-total mb-3">
                  <h5 class="font-weight-normal mb-0">Subtotal**</h5>
                  <h4 class="text-secondary mb-0">IDR4.000.000</h4>
                </div>
                <div class="additional-info mb-3">
                  <div class="info-wrapper">
                    <i class="air ai-info-circle" />
                    <div>
                      <p class="mb-0 text-uppercase">
                        YOU MAY GET 400 HWG POINTS FROM THIS BOOKING
                      </p>
                      <a href="/"> Learn MORE aBOUT HWG POINTS </a>
                    </div>
                  </div>
                </div>
                <hr class="my-4" />
                <div class="booking-total mb-1">
                  <h5 class="font-weight-normal mb-0">Down Payment</h5>
                  <h4 class="mb-0">IDR2.000.000</h4>
                </div>
                <div class="info">
                  <p class="mb-0">*Minimum charge/spending</p>
                  <p class="mb-0">**Before 10% service fee and 10% tax</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div :class="['contact-details mb-4', anim(5)]">
              <h5 class="text-uppercase mb-3">CONTACT DETAILS</h5>

              <p class="mb-1 font-weight-bold">Jennifer</p>
              <p class="mb-0">+62 1234567890</p>
              <p class="mb-0">jennifer@gmail.com</p>
              <p>Indonesian</p>
              <p>Notes: I want my table as near as possible to the stage</p>
            </div>
            <div :class="['voucher-wrapper', anim(6)]">
              <h5 class="text-uppercase mb-3">Voucher</h5>
              <div class="voucher-body" @click="openVoucher">
                <img
                  src="/img/reservation/icon/voucher.svg"
                  alt="voucher"
                  class="img-fluid"
                />
                <p class="mb-0">Use voucher to get discounts</p>
              </div>
            </div>
            <div :class="['payment-method', anim(7)]">
              <h5 class="text-uppercase mb-3">Payment Method</h5>
              <div class="payment-body">
                <div class="col-left">
                  <img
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
                  <AntiButton
                    variant="outline-primary"
                    class-name="text-dark"
                    @click="openPayment"
                  >
                    Change
                  </AntiButton>
                </div>
              </div>
              <div class="cashback-wrapper">
                <div>
                  <p class="mb-0 font-size-14px text-muted">Use Cashback</p>
                  <p class="mb-0 font-size-14px">Available Cashback: 500.000</p>
                </div>
                <VueToggles :width="50" checkedBg="#12C9D3" />
              </div>
            </div>
            <AntiButton
              variant="primary"
              :class-name="['btn-block mb-3', anim(8)]"
            >
              Proceed to Payment
            </AntiButton>
            <p :class="['text-center mb-5', anim(9)]">
              By proceeding to payment, I agree to
              <nuxt-link to="/" class="tnc-button">
                HWG Booking Terms and Conditions
              </nuxt-link>
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
