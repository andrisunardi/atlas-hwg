<script setup>
import { useModal } from "vue-final-modal"
import vSelect from "vue-select"
import { VueTelInput } from "vue-tel-input"

import ModalDate from "@/components/global/modal-reservation-date.vue"
import ModalSection from "@/components/global/modal-reservation-section.vue"
import ModalPackage from "@/components/global/modal-reservation-package.vue"
import ReservationStep from "@/components/global/reservation-step.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"

definePageMeta({
  layout: "reservation",
})

const [target, anim] = useScrollAnim()

const { open: openDate, close: closeDate } = useModal({
  component: ModalDate,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeDate()
      },
    }
  }),
})

const { open: openSection, close: closeSection } = useModal({
  component: ModalSection,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeSection()
      },
    }
  }),
})

const { open: openPackage, close: closePackage } = useModal({
  component: ModalPackage,
  attrs: computed(() => {
    return {
      onConfirm() {
        closePackage()
      },
    }
  }),
})

const menuList = [
  {
    title: "Choose Date",
    desc: "You can only book for 7 days from today",
    func: () => openDate(),
  },
  {
    title: "Choose Section",
    desc: "Pick where you’ll enjoy the view and party",
    func: () => openSection(),
  },
  {
    title: "Choose Package",
    desc: "Pick the most suitable package for you",
    func: () => openPackage(),
  },
]

const formData = ref({
  name: "",
  idNumber: "",
  mobileNumber: "",
  email: "",
  nationality: "",
  message: "",
})

const nationalityOptions = [
  { value: "Indonesia", label: "Indonesia" },
  { value: "Singapore", label: "Singapore" },
]

const submitForm = () => {
  console.log("submit", formData.value)
}
</script>

<template>
  <div>
    <section class="sc-reservation-landing" ref="target">
      <ReservationStep :active="0" :class="['d-md-none', anim(1)]" />
      <div class="container">
        <div class="row">
          <div class="col-lg-6">
            <h1 :class="['reservation-title', anim(1)]">PLAN YOUR VISIT</h1>
            <p :class="anim(2)">
              You are one step away from partying at Atlas Beach Club
            </p>
          </div>
          <div class="col-lg-6 position-relative">
            <ReservationStep
              :active="0"
              :class="['d-md-flex d-none', anim(3)]"
            />
          </div>
        </div>
        <div class="row plan-menu">
          <div v-for="(item, i) in menuList" class="col-md-4" :key="i">
            <!-- Give class "selected" for menu that has been selected -->
            <div
              @click="item.func"
              :class="[
                'menu-item',
                anim(4 + i),
                i === 0 ? 'selected' : '',
                i === 2 ? 'disabled' : '',
              ]"
            >
              <!-- ********** Oranment for menu that has been selected ********** -->
              <div v-if="i === 0" class="check-icon">
                <div class="check-wrapper">
                  <i class="ail ai-check" />
                </div>
              </div>
              <AntiImage
                v-if="i === 0"
                src="/img/reservation/img_reservation-menu.png"
                alt="gfx"
                class-name="img-fluid menu-gfx"
              />
              <AntiButton v-if="i === 0" variant="link" class-name="btn-edit">
                Edit
              </AntiButton>
              <!-- ********** Oranment for menu that has been selected ********** -->
              <div class="menu-body">
                <div class="row row-0">
                  <div
                    :class="['col-12 col-title', i === 0 ? 'order-last' : '']"
                  >
                    <h2 class="menu-title">{{ item.title }}</h2>
                    <div v-if="i === 0" class="table-name">MS-14</div>
                  </div>
                  <div class="col-12">
                    <p class="menu-desc mb-0">{{ item.desc }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="form-wrapper">
          <h2 :class="['h1 form-title', anim(7)]">FILL IN YOUR DETAILS</h2>
          <p :class="['mb-5', anim(8)]">
            Review your booking before you proceed to payment
          </p>
          <div class="row">
            <div class="col-lg-6">
              <div class="form-body pb-main">
                <h5 :class="['text-uppercase', anim(9)]">Contact Details</h5>
                <p :class="anim(10)">
                  <nuxt-link class="btn btn-link login-link"> Login </nuxt-link>
                  to gain points from your booking or continue as guest
                </p>
                <form :class="['form', anim(11)]" @submit.prevent="submitForm">
                  <div class="form-row">
                    <div class="col-12">
                      <input
                        v-model="formData.name"
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Name"
                        required
                      />
                    </div>
                    <div class="col-md-12">
                      <VueTelInput
                        v-model="formData.mobileNumber"
                        :inputOptions="{ placeholder: 'Mobile Number' }"
                      />
                    </div>
                    <!-- <div class="col-md-12">
                      <input
                        v-model="formData.mobileNumber"
                        type="text"
                        id="mobileNumber"
                        name="mobileNumber"
                        placeholder="Mobile Number"
                        required
                      />
                    </div> -->
                    <div class="col-md-12">
                      <input
                        v-model="formData.email"
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email"
                        class="mb-1"
                        required
                      />
                      <p class="text-muted font-size-12px">
                        Reservation confirmation will be sent to this email
                        after payment is complete.
                      </p>
                    </div>
                    <div class="col-md-12">
                      <vSelect
                        v-model="formData.nationality"
                        :options="nationalityOptions"
                        id="nationality"
                        name="nationality"
                        placeholder="Nationality"
                        :searchable="false"
                        :clearable="false"
                        required
                      />
                    </div>
                    <div class="col-md-12">
                      <textarea
                        v-model="formData.message"
                        type="textarea"
                        id="message"
                        name="message"
                        placeholder="Notes, e.g: I want my table as near as possible to the stage (optional)"
                        rows="5"
                        class="mb-1"
                        required
                      />
                      <p class="text-muted font-size-12px">
                        Special request is subject to the host’ discretion
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div class="offset-lg-1 col-lg-5 position-relative">
              <div :class="['booking-info', anim(12)]">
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
                  <div class="booking-list">
                    <div class="booking-item mb-3">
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
                          <div class="w-100 d-flex justify-content-between">
                            <p class="font-size-14px mb-0">x1</p>
                            <p class="font-size-14px mb-0 d-md-none">
                              IDR4.000.000
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="col-right d-none d-md-block">
                        <h5 class="font-weight-normal mb-0">IDR4.000.000</h5>
                      </div>
                    </div>
                  </div>
                  <div class="booking-total mb-3">
                    <h5 class="font-weight-normal mb-0">Subtotal**</h5>
                    <h4 class="text-secondary mb-0">IDR.4.000.000</h4>
                  </div>
                  <div class="additional-info mb-3">
                    <div class="info-wrapper">
                      YOU MAY GET 400 HWG POINTS FROM THIS BOOKING
                    </div>
                  </div>
                  <hr class="my-4" />
                  <div class="booking-total mb-3">
                    <h5 class="font-weight-normal mb-0">Down Payment</h5>
                    <h4 class="mb-0">IDR.2.000.000</h4>
                  </div>
                  <div class="info">
                    <p class="mb-0">*Minimum charge/spending</p>
                    <p class="mb-0">**Before 10% service fee and 10% tax</p>
                  </div>
                </div>
              </div>
              <div :class="['checkout-wrapper', anim(13)]">
                <div class="row">
                  <div class="col-7">
                    <p class="mb-1">Down Payment</p>
                    <h4>IDR2.000.000</h4>
                    <p class="font-size-12px mb-0">Subtotal IDR4.000.000</p>
                  </div>
                  <div class="col-5 col-right">
                    <AntiButton variant="primary" class-name="btn-block">
                      Check Out
                    </AntiButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
