<script setup lang="ts">
import { useModal } from "vue-final-modal"
import moment from "moment-timezone"

import ReservationStep from "@/components/global/reservation-step.vue"
import ModalVoucher from "@/components/global/modal-reservation-voucher.vue"
import ModalPayment from "@/components/global/modal-reservation-payment.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { TableMap } from "@/models/TableMap"

import { ecomDataLayer, outletLink } from "@/utils/Utils"

const [target, anim] = useScrollAnim()
const isSubmiting = ref(false)
const agreeChecked = ref(false)

const api = useApi()

const router = useRouter()
const route = useRoute()

const store = useReservation()
const _home = useHome()
const { selectedSection, selectedTime, selectedDate } = store

const page = usePage()
const isSuperClub = computed(() => route.path.includes("super-club"))

const outlet_id = isSuperClub.value
  ? NIGHT_CLUB_OUTLET_ID
  : BEACH_CLUB_OUTLET_ID

// ==================== DEFINE MODAL ====================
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

// ==================== DEFINE MODAL ====================

// ==================== DEFINE FUNCTION ====================
const handleSubmit = async () => {
  try {
    isSubmiting.value = true

    if (!store.selectedSpot.id) {
      await store.getTableMapList(
        outlet_id,
        store.selectedDate.date,
        store.selectedSection.selectedPrice.group.id
      )

      const currentLayout =
        store.getLayout.layout[store.selectedSection.table_section.id]

      const getLayout = currentLayout.maps.find(
        (x) => x.tableId === store.selectedSection.id
      )

      const filterLayout = getLayout?.tableList?.map((x) =>
        TableMap.fromJson(x)
      )
      filterLayout.forEach((item) => {
        const dataMapping = store.tables.find((x) => x.id === item.tableId)

        item.table = dataMapping
        item.status = dataMapping?.status
      })
    }

    const etaMinuteLength = store.formData.eta?.minutes?.toString().length

    const sendData = {
      date: moment(store.selectedDate.date).format("YYYY-MM-DD"),
      outlet_id,
      tables: [
        {
          seating_id: store.selectedTime.group.id,
          table_id: store.selectedSpot.id,
        },
      ],
      // table_category_ids: [store.selectedSection.id],
      // seating_id: store.selectedTime.group.id,
      // table_ids: store.selectedSpot.id
      //   ? [store.selectedSpot.id]
      //   : [getRandomTable?.tableId],
      date_of_birth: moment(store.formData.date).format("YYYY-MM-DD"),
      package_id: store.selectedPackage.id || null,
      name: store.formData.name,
      phone: store.formData.mobileNumber,
      email: store.formData.email,
      nationality_id: store.formData.nationality.id,
      eta: `${store.formData.eta?.hours}:${
        etaMinuteLength === 1
          ? `0${store.formData.eta?.minutes}`
          : store.formData.eta?.minutes
      }`,
      notes: store.formData.message,
    }

    console.log("sendData", sendData)
    const submitForm = await store.handleProceed(sendData)

    console.log("submitForm", submitForm)

    if (submitForm.payment.invoice_url) {
      ecomDataLayer({
        event: "begin_checkout",
        date_visit: store.selectedDate.date,
        spot_visit: `${store.selectedSection.name} (${store.selectedSpot.name})`,
        addon_package: store.selectedPackage.name || undefined,
        ecommerce: {
          currency: "IDR",
          value:
            store.selectedTime.price +
            parseInt(store.selectedPackage.price || 0),
          coupon: "None",
          userEmail: store.formData.email,
          items: [
            {
              item_id: store.selectedTime.id,
              item_name: `${store.selectedSection.name} (${store.selectedSpot.name})`,
              affiliation:
                outlet_id === BEACH_CLUB_OUTLET_ID
                  ? "Atlas Beach Club"
                  : "Atlas Super Club",
              coupon: "None",
              currency: "IDR",
              discount: "None", //'without quotation mark',
              index: 1, //'increase for each item in list',
              item_brand:
                outlet_id === BEACH_CLUB_OUTLET_ID
                  ? "Atlas Beach Club"
                  : "Atlas Super Club",
              item_list_id: localStorage.getItem("item_reserve"), // booking_from_header_reserve, etc
              item_list_name: localStorage.getItem("item_name"), // Booking From Header Reserve, etc
              item_variant: store.selectedTime.name,
              price:
                store.selectedTime.price +
                parseInt(store.selectedPackage.price || 0), //'without quotation mark & plain number without 1000 separator',
              quantity: 1, //'without quotation mark'
            },
          ],
        },
      })
      // meta
      dataLayer({
        event: "begin_checkout_477594907087579",
        meta_event: "Begin_Checkout",
      })
      // tiktok
      dataLayer({
        event: "begin_checkout_7246300868616716289",
        tiktok_trigger_event: "begin_checkout",
      })

      store.clickDate({})
      store.clickSection({})
      store.clickSpot({})
      store.clickTime({})
      store.setTimer({ active: false, value: 6 * 60 })

      window.open(submitForm.payment.invoice_url, "_blank")
      store.savePaymentInfo(submitForm.payment)

      router.push(`/${outletLink(route.path)}/reservation/payment`)
      // store.$reset()
    }
  } finally {
    isSubmiting.value = false
  }
}

onMounted(() => {
  _home.getOutlet(outlet_id)
})

// ==================== DEFINE FUNCTION ====================
</script>

<template>
  <section class="sc-reservation-landing sc-reservation-confirm" ref="target">
    <ReservationStep :active="1" :class="['d-md-none', anim(1)]" />
    <div class="container-fluid">
      <div :class="anim(1)">
        <AntiButton
          variant="link"
          :link="`/${
            outlet_id === NIGHT_CLUB_OUTLET_ID ? 'super-club' : 'beach-club'
          }/reservation`"
        >
          <i class="air ai-chevron-left" />
          <span class="ml-2">Back</span>
        </AntiButton>
      </div>
      <div class="row">
        <div class="col-lg-6">
          <div class="d-flex justify-content-between align-items-center">
            <h1 :class="['reservation-title', anim(1)]">
              CONFIRM YOUR BOOKING
            </h1>
            <div v-if="store.timer.active" :class="anim(7)">
              <div class="form-timer">
                <span class="timer-label">Book in</span>
                <span class="timer-value">{{ store.formattedTime }}</span>
              </div>
            </div>
          </div>
          <p :class="anim(2)">
            Review your booking before you proceed to payment
          </p>
        </div>
        <div class="col-lg-6 position-relative">
          <ReservationStep
            :active="1"
            :class="[
              'd-md-inline-flex justify-content-end float-right d-none',
              anim(3),
            ]"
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
                  <NuxtImg
                    loading="lazy"
                    :src="`/img/reservation/icon/location${
                      outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
                    }.svg`"
                    alt="location"
                    class="img-fluid"
                  />
                  <p class="mb-0">
                    Atlas
                    {{ outlet_id === NIGHT_CLUB_OUTLET_ID ? "Super" : "Beach" }}
                    Club
                  </p>
                </div>
                <div v-if="store.selectedDate.date" class="place-time-item">
                  <NuxtImg
                    loading="lazy"
                    :src="`/img/reservation/icon/calendar${
                      outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
                    }.svg`"
                    alt="calendar"
                    class="img-fluid"
                  />
                  <div>
                    <p class="mb-0">
                      {{
                        moment(store.selectedDate.date).format(
                          "ddd, DD MMMM YYYY"
                        )
                      }}
                    </p>
                    <p
                      v-if="store.selectedDate.event"
                      class="mb-0 text-muted text-uppercase font-size-14px"
                    >
                      Special Performance: {{ store.selectedDate.event.name }}
                    </p>
                  </div>
                </div>
                <div v-if="selectedTime.id" class="place-time-item">
                  <NuxtImg
                    loading="lazy"
                    :src="`/img/reservation/img_reservation-time${
                      outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
                    }.svg`"
                    alt="calendar"
                    class="img-fluid"
                  />
                  <p class="mb-0">
                    {{ selectedTime.name }}
                    ({{ convertTo12HourFormat(selectedTime.start_time) }}
                    -
                    {{ convertTo12HourFormat(selectedTime.end_time) }})
                  </p>
                </div>
              </div>
              <div v-if="selectedSection.id" class="booking-list mb-3">
                <div class="booking-item">
                  <div class="col-left w-100">
                    <div class="w-100px">
                      <AntiRatioImage
                        :src="selectedSection.image_url"
                        class-name="img-fluid"
                        ratio="r-1-1"
                        alt="image"
                      />
                    </div>
                    <div class="body-wrapper w-100">
                      <p class="font-size-14px text-uppercase mb-1">
                        {{ selectedSection.table_section?.name }} (FOR
                        {{ selectedSection.maximum_capacity }}
                        PEOPLE)
                      </p>
                      <h5 class="mb-1">
                        {{ selectedSection?.name }}
                        <span v-if="store.selectedSpot?.name">
                          ({{ store.selectedSpot?.name }})
                        </span>
                      </h5>
                      <h5 v-if="store.selectedPackage?.name" class="mb-1">
                        {{ store.selectedPackage.name }}
                      </h5>
                      <!-- <div class="w-100 d-flex justify-content-between">
                        <p class="font-size-14px mb-0 d-md-none">
                          {{
                            currencyConverter(
                              selectedSection.selectedPrice.price,
                              store.currency
                            )
                          }}
                        </p>
                      </div> -->
                    </div>
                  </div>
                </div>
                <!-- <div
                  v-if="selectedSection.table?.down_payment"
                  class="d-flex w-100 justify-content-between"
                >
                  <p class="font-size-14px mb-0">x1</p>
                  <p class="font-size-18px mb-0">
                    {{
                      currencyConverter(
                        selectedSection.table?.down_payment,
                        store.currency
                      )
                    }}
                  </p>
                </div> -->
              </div>
              <div v-if="store.selectedSection.id">
                <div class="d-flex justify-content-end">
                  <button
                    v-if="store.currency !== 'IDR'"
                    class="btn d-flex p-0"
                    v-tooltip="{
                      triggers: ['hover', 'click'],
                      content:
                        'The currency conversion is an approximation; the exact charge depends on the current exchange rate.',
                    }"
                  >
                    <h6 class="mb-0 text-secondary">ESTIMATED PRICE</h6>
                    <NuxtImg
                      loading="lazy"
                      src="/img/common/img_icon-info-round.svg"
                      class="img-fluid ml-2"
                      alt="info"
                    />
                  </button>
                </div>
                <div v-if="selectedTime.price" class="booking-total mb-3">
                  <h5 class="font-weight-normal mb-0">Subtotal</h5>
                  <h4 class="mb-0 subtotal">
                    {{
                      currencyConverter(
                        selectedTime.price +
                          parseInt(store.selectedPackage.price || 0),
                        store.currency
                      )
                    }}
                  </h4>
                </div>
                <div
                  v-if="
                    selectedDate?.event?.credit_description ||
                    selectedDate?.event?.credit
                  "
                  class="credit-info mt-3"
                >
                  <i class="air ai-info-circle mr-1" />
                  <span v-html="selectedDate?.event?.credit_description" />
                  <span
                    v-if="
                      !selectedDate?.event?.credit_description &&
                      selectedDate?.event?.credit
                    "
                  >
                    Your payment is {{ selectedDate?.event?.credit }}% credited
                    during your visit.
                  </span>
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
                <!-- <hr class="my-4" />
                <div class="booking-total mb-1">
                  <h5 class="font-weight-normal mb-0">Down Payment</h5>
                  <h4 class="mb-0">
                    {{
                      currencyConverter(
                        selectedSection.selectedPrice.price,
                        store.currency
                      )
                    }}
                  </h4>
                </div>
                <div class="info">
                  <p class="mb-0">*Minimum charge/spending</p>
                  <p class="mb-0">**Before 10% service fee and 10% tax</p>
                </div> -->
              </div>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div :class="['contact-details mb-4', anim(5)]">
            <h5 class="text-uppercase mb-3">CONTACT DETAILS</h5>

            <p class="mb-1 font-weight-bold">{{ store.formData.name }}</p>
            <p class="mb-0">{{ store.formData.mobileNumber }}</p>
            <p class="mb-0">
              {{ moment(store.formData.date).format("DD MMMM YYYY") }}
            </p>
            <p class="mb-0">{{ store.formData.email }}</p>
            <p>{{ store?.formData?.nationality?.label }}</p>
            <p class="mb-0" v-if="store.formData.eta">
              ETA:
              {{
                convertTo12HourFormat(
                  ` ${store.formData.eta.hours}:${store.formData.eta.minutes}`
                )
              }}
            </p>
            <p v-if="store.formData.message">
              Notes: {{ store.formData.message }}
            </p>
          </div>
          <!-- <div :class="['voucher-wrapper', anim(6)]">
            <h5 class="text-uppercase mb-3">Voucher</h5>
            <div class="voucher-body" @click="openVoucher">
              <NuxtImg loading="lazy"
                src="/img/reservation/icon/voucher.svg"
                alt="voucher"
                class="img-fluid"
              />
              <p class="mb-0">Use voucher to get discounts</p>
            </div>
          </div> -->
          <!-- <div :class="['payment-method', anim(7)]">
            <h5 class="text-uppercase mb-3">Payment Method</h5>
            <div class="payment-body">
              <div class="col-left">
                <NuxtImg loading="lazy"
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
          </div> -->
          <div class="mb-3" :class="[anim(9)]">
            <p class="mb-0">
              By proceeding to payment, I agree to
              <AntiButton
                variant="link"
                target="_blank"
                class="tnc-button"
                :link="_home?.outlet?.terms_and_conditions"
              >
                Atlas Beach Fest's Booking Terms and Conditions
              </AntiButton>
            </p>
          </div>
          <AntiButton
            variant="primary"
            :class-name="['btn-block mb-5', anim(10)]"
            @click="handleSubmit"
            :disabled="store.isLoading"
            :class="store.isLoading ? 'loading' : ''"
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
