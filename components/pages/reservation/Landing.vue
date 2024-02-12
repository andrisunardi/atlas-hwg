<script setup>
import { useModal } from "vue-final-modal"
import dayjs from "dayjs"
import vSelect from "vue-select"
import { VueTelInput } from "vue-tel-input"

import { useVuelidate } from "@vuelidate/core"
import { required, email, maxLength } from "@vuelidate/validators"

import ModalDate from "@/components/global/modal-reservation-date.vue"
import ModalSection from "@/components/global/modal-reservation-section.vue"
import ModalPackage from "@/components/global/modal-reservation-package.vue"
import ReservationStep from "@/components/global/reservation-step.vue"

import { currencyConverter } from "~/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"

const router = useRouter()
const store = useReservation()
const [target, anim] = useScrollAnim("fadeInUp")

// ==================== DEFINE MODAL ====================
const { open: openDate, close: closeDate } = useModal({
  component: ModalDate,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeDate()
      },
      onSelect(val) {
        store.clickDate(val)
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
      onSelect(val) {
        store.clickSection(val)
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
// ==================== DEFINE MODAL ====================

// ==================== DEFINE STATE ====================
const renderMenu = ref(false)

const menuList = computed(() => [
  {
    title: store.selectedDate.date
      ? dayjs(store.selectedDate.date).format("ddd, DD MMM YYYY")
      : "DATE",
    desc: store.selectedDate.date
      ? "DATE"
      : "Max 7-day booking window from today",
    func: () => openDate(),
    selected: store.selectedDate,
    active: store.dateActive,
  },
  {
    title: store.selectedSection.tableId
      ? store.selectedSection.table.category.name
      : "Section",
    desc: store.selectedSection.tableId
      ? store.selectedSection.layout.text.toUpperCase()
      : "Pick your spot to enjoy the view & party",
    func: () => openSection(),
    selected: store.selectedSection,
    active: store.sectionActive,
  },
  {
    title: "Package",
    desc: "Pick the most suitable package for you (belum ada api)",
    func: () => openPackage(),
    selected: store.selectedPackage.id,
    isSectionSelected: !store.selectedSection.tableId,
    active: store.packageActive,
  },
])

const currentForm = store.formData
const formData = ref({
  name: currentForm.name || "",
  mobileNumber: currentForm.mobileNumber || "",
  email: currentForm.email || "",
  nationality: currentForm.nationality || "",
  message: currentForm.message || "",
})

const rules = {
  name: { required },
  mobileNumber: { required },
  email: { required, email },
  nationality: { required },
}

const v$ = useVuelidate(rules, formData)
// ==================== DEFINE STATE ====================

// ==================== DEFINE FUNCTION ====================
const submitForm = () => {
  v$.value.$touch() // Trigger validation

  if (v$.value.$pending || v$.value.$error) {
    // If there are pending validations or errors, don't submit the form
    return
  }
  store.submitForm(formData.value)
  router.push("/beach-club/reservation/confirm")
}
// ==================== DEFINE FUNCTION ====================

// ==================== DEFINE LIFESYCLE ====================
onMounted(async () => {
  renderMenu.value = true
  store.getNationality()
})
// ==================== DEFINE LIFESYCLE ====================
</script>

<template>
  <div>
    <section v-if="renderMenu" class="sc-reservation-landing" ref="target">
      <ReservationStep :active="0" :class="['d-md-none', anim(1)]" />
      <div class="container-fluid">
        <div class="row">
          <div class="col-lg-6">
            <h1 :class="['reservation-title mb-0', anim(1)]">
              PLAN YOUR VISIT
            </h1>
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
        <div class="form-wrapper">
          <div class="row">
            <div class="col-lg-8">
              <ul class="reservation-plan" :class="anim(4)">
                <li
                  v-for="(item, i) in menuList"
                  class="plan-item"
                  :class="[
                    item.active,
                    item.isSectionSelected ? 'disabled' : '',
                  ]"
                  :key="i"
                >
                  <div class="menu-asset">
                    <img
                      src="/img/reservation/img_reservation-menu.png"
                      class="img-fluid menu-gfx"
                      alt="gfx"
                    />
                  </div>
                  <div class="col-left">
                    <div class="check-wrapper">
                      <i class="air ai-check" />
                    </div>
                    <div class="row">
                      <div class="col-12 title-col">
                        <h4 class="mb-0 text-uppercase">
                          {{ item.title }}
                        </h4>
                        <span
                          v-if="item.selected?.table?.name"
                          class="table-id"
                        >
                          {{ item.selected?.table?.name }}
                        </span>
                      </div>
                      <div class="col-12">
                        <p class="mb-0">{{ item.desc }}</p>
                      </div>
                    </div>
                  </div>
                  <div class="col-right">
                    <AntiButton
                      v-if="item.active === 'active table'"
                      variant="outline-primary"
                      class-name="btn-block"
                      @click="item.func"
                    >
                      Choose your Spot
                    </AntiButton>
                    <AntiButton
                      variant="outline-primary"
                      class-name="btn-block mt-0"
                      @click="item.func"
                    >
                      {{ item.active ? `Edit` : `Choose ${item.title}` }}
                    </AntiButton>
                  </div>
                  <div class="info-section">
                    <span>
                      <i class="air ai-info-circle" /> Choose Section First
                    </span>
                  </div>
                </li>
              </ul>
              <div class="form-body mb-4">
                <div class="mb-4">
                  <h2 :class="['title-secondary mb-0', anim(7)]">
                    FILL IN YOUR DETAILS
                  </h2>
                  <p :class="['title-secondary', anim(8)]">
                    Review your booking before you proceed to payment
                  </p>
                </div>

                <h5 :class="['text-uppercase', anim(9)]">Contact Details</h5>
                <!-- <p :class="anim(10)">
                  <nuxt-link class="btn login-link"> Login </nuxt-link>
                  to gain points from your booking or continue as guest
                </p> -->
                <form :class="['form', anim(11)]" @submit.prevent="submitForm">
                  <div class="form-row">
                    <div class="col-12">
                      <div class="input-wrapper">
                        <input
                          v-model="formData.name"
                          type="text"
                          id="name"
                          name="name"
                          placeholder="Name"
                        />
                        <div
                          class="input-errors"
                          v-for="error of v$.name.$errors"
                          :key="error.$uid"
                        >
                          <span class="font-size-12px text-danger">
                            {{ error.$message }}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-12">
                      <div class="input-wrapper">
                        <VueTelInput
                          v-model="formData.mobileNumber"
                          :inputOptions="{
                            placeholder: 'Mobile Number',
                          }"
                          mode="international"
                        />
                        <div
                          class="input-errors"
                          v-for="error of v$.mobileNumber.$errors"
                          :key="error.$uid"
                        >
                          <span class="font-size-12px text-danger">
                            {{ error.$message }}
                          </span>
                        </div>
                      </div>
                    </div>
                    <!-- <div class="col-md-12">
                      <input
                        v-model="formData.mobileNumber"
                        type="text"
                        id="mobileNumber"
                        name="mobileNumber"
                        placeholder="Mobile Number"
                        
                      />
                    </div> -->
                    <div class="col-md-12">
                      <div class="input-wrapper">
                        <input
                          v-model="formData.email"
                          type="email"
                          id="email"
                          name="email"
                          placeholder="E-mail"
                          class="mb-1"
                        />
                        <p class="text-muted font-size-12px">
                          Reservation confirmation will be sent to this email
                          after payment is complete.
                        </p>
                        <div
                          class="input-errors"
                          v-for="error of v$.email.$errors"
                          :key="error.$uid"
                        >
                          <span class="font-size-12px text-danger">
                            {{ error.$message }}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-12">
                      <div class="input-wrapper">
                        <vSelect
                          v-model="formData.nationality"
                          :options="store.nationality"
                          id="nationality"
                          name="nationality"
                          placeholder="Nationality"
                          :searchable="true"
                          :clearable="false"
                        />
                        <div
                          class="input-errors"
                          v-for="error of v$.nationality.$errors"
                          :key="error.$uid"
                        >
                          <span class="font-size-12px text-danger">
                            {{ error.$message }}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-12">
                      <div class="input-wrapper">
                        <textarea
                          v-model="formData.message"
                          type="textarea"
                          id="message"
                          name="message"
                          placeholder="Notes, e.g: I want my table as near as possible to the stage (optional)"
                          rows="5"
                          class="mb-1"
                        />
                        <p class="text-muted font-size-12px">
                          Special request is subject to the host’ discretion
                        </p>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div class="col-lg-4 position-relative">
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
                    <div v-if="store.selectedDate.date" class="place-time-item">
                      <img
                        src="/img/reservation/img_reservation-calendar.svg"
                        alt="calendar"
                        class="img-fluid"
                      />
                      <p class="mb-0">
                        {{
                          dayjs(store.selectedDate.date).format(
                            "ddd, DD MMMM YYYY"
                          )
                        }}
                      </p>
                    </div>
                  </div>
                  <div
                    v-if="store.selectedSection.tableId"
                    class="booking-list mb-3"
                  >
                    <div class="booking-item">
                      <div class="col-left w-100">
                        <AntiImage
                          src="/img/reservation/img_reservation-booking.jpg"
                          class-name="img-fluid"
                          alt="image"
                        />
                        <div class="body-wrapper w-100">
                          <p class="font-size-14px text-uppercase mb-1">
                            {{ store.selectedSection.layout.text }} (FOR
                            {{
                              store.selectedSection.table.category
                                .maximum_capacity
                            }}
                            PEOPLE)
                          </p>
                          <h5 class="mb-1">
                            {{ store.selectedSection.table?.category?.name }}
                            <span v-if="store.selectedSection.table?.name">
                              ({{ store.selectedSection.table?.name }})
                            </span>
                          </h5>
                          <h5 class="mb-1">Silver Package (belum ada)</h5>
                          <div class="w-100 d-flex justify-content-between">
                            <p class="font-size-14px mb-0 d-md-none">
                              {{
                                currencyConverter(
                                  store.selectedSection.table?.down_payment,
                                  store.currency
                                )
                              }}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-if="store.selectedSection.table?.down_payment"
                      class="d-flex w-100 justify-content-between"
                    >
                      <p class="font-size-14px mb-0">x1</p>
                      <p class="font-size-18px mb-0">
                        {{
                          currencyConverter(
                            store.selectedSection.table?.down_payment,
                            store.currency
                          )
                        }}
                      </p>
                    </div>
                  </div>
                  <div v-if="store.selectedSection.tableId">
                    <div
                      v-if="store.selectedSection.table?.down_payment"
                      class="booking-total mb-3"
                    >
                      <h5 class="font-weight-normal mb-0">Subtotal**</h5>
                      <h4 class="mb-0 subtotal">
                        {{
                          currencyConverter(
                            store.selectedSection.table?.down_payment,
                            store.currency
                          )
                        }}
                      </h4>
                    </div>
                    <!-- <div class="additional-info mb-3">
                      <div class="info-wrapper">
                        <i class="air ai-info-circle" />
                        <div>
                          <p class="mb-0 text-uppercase">
                            YOU MAY GET 400 HWG POINTS FROM THIS BOOKING
                          </p>
                          <a href="/"> Learn MORE aBOUT HWG POINTS </a>
                        </div>
                      </div>
                    </div> -->
                    <hr class="my-4" />
                    <div class="booking-total mb-1">
                      <h5 class="font-weight-normal mb-0">Down Payment</h5>
                      <h4 class="mb-0">
                        {{
                          currencyConverter(
                            store.selectedSection.table?.down_payment,
                            store.currency
                          )
                        }}
                      </h4>
                    </div>
                    <div class="info">
                      <p class="mb-0">*Minimum charge/spending</p>
                      <p class="mb-0">**Before 10% service fee and 10% tax</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="store.dateActive && store.sectionActive"
          class="sticky-checkout"
        >
          <div class="container-fluid">
            <div class="row">
              <div class="offset-lg-8 col-lg-4">
                <div :class="['checkout-wrapper', anim(1)]">
                  <div class="row">
                    <div class="col-7">
                      <p class="mb-1">Down Payment</p>
                      <h4>
                        {{
                          currencyConverter(
                            store.selectedSection.table?.down_payment,
                            store.currency
                          )
                        }}
                      </h4>
                      <p class="font-size-12px mb-0">
                        Subtotal
                        {{
                          currencyConverter(
                            store.selectedSection.table?.down_payment,
                            store.currency
                          )
                        }}
                      </p>
                    </div>
                    <div class="col-5 col-right">
                      <AntiButton
                        variant="primary"
                        class-name="btn-block"
                        @click="submitForm"
                      >
                        Check Out
                      </AntiButton>
                    </div>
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
