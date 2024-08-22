<script setup lang="ts">
import { useVuelidate } from "@vuelidate/core"
import { required, email, minLength, maxLength } from "@vuelidate/validators"

import ReservationStep from "@/components/global/reservation-step.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { ecomDataLayer } from "@/utils/Utils"

import { outletLink } from "~/utils/Utils"

import { isEmpty } from "lodash"

// ==================== DEFINE STATE ====================
const [target, anim] = useScrollAnim("fadeInUp")

const router = useRouter()
const route = useRoute()
const store = useReservation()
const page = usePage()
const authApi = useAuth()
const outlet_id = page.getOutletId

const renderMenu = ref(false)
const accountInfo = computed(() => authApi.accountInfo)

// ==================== DEFINE STATE ====================

// ==================== DEFINE FORM ====================
const currentForm = store.formData

const formData = ref({
  name: currentForm.name || "",
  mobileNumber: currentForm.mobileNumber || "",
  date: currentForm.date || "",
  email: currentForm.email || "",
  nationality: currentForm.nationality || "",
  eta: currentForm.eta || "",
  message: currentForm.message || "",
})

const rules = {
  name: { required, minLength: minLength(6) },
  mobileNumber: { required, minLength: minLength(10) },
  date: { required },
  email: { required, email },
  nationality: { required },
  eta: { required },
  message: { maxLength: maxLength(300) },
}

const v$ = useVuelidate(rules, formData)
// ==================== DEFINE FORM ====================

// ==================== DEFINE FUNCTION ====================
const submitForm = () => {
  v$.value.$touch() // Trigger validation

  if (v$.value.$pending || v$.value.$error) {
    // If there are pending validations or errors, don't submit the form
    return
  }

  ecomDataLayer({
    event: "add_to_cart",
    date_visit: store.selectedDate.date,
    spot_visit: `${store.selectedSection.name} (${store.selectedSpot.name})`,
    addon_package: store.selectedPackage.name || undefined,
    ecommerce: {
      currency: "IDR",
      value:
        store.selectedTime.price + parseInt(store.selectedPackage.price || 0),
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
          item_variant: store.selectedTime.group.name,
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
    event: "add_to_cart_477594907087579",
    meta_event: "Add_To_Cart",
  })
  // tiktok
  dataLayer({
    event: "add_to_cart_7246300868616716289",
    tiktok_trigger_event: "add_to_cart",
  })

  store.submitForm(formData.value)
  router.push(`/${outletLink(route.path)}/reservation/confirm`)
}
// ==================== DEFINE FUNCTION ====================

// ==================== DEFINE LIFESYCLE ====================
onMounted(async () => {
  renderMenu.value = true
  store.getNationality()

  if (accountInfo.value && isEmpty(currentForm)) {
    const getFormData = {
      name: accountInfo?.value?.name || "",
      mobileNumber: accountInfo?.value?.phone || "",
      date: new Date(accountInfo?.value?.date_of_birth) || "",
      email: accountInfo?.value?.email || "",
      nationality: accountInfo?.value?.nationality
        ? {
            id: accountInfo?.value?.nationality.id,
            label: accountInfo?.value?.nationality.name,
            value: accountInfo?.value?.nationality.name,
          }
        : "",
      eta: "",
      message: "",
    }

    formData.value = getFormData

    //   store.submitForm(getFormData)
  }

  // for datalayer
  const dateTracker = useCookie<boolean>("dateTracker")
  dateTracker.value = false
})

console.log("selectedTime", store.selectedTime?.group?.start_time)

watchEffect(() => {
  if (store.selectedTime?.group?.start_time && !formData.value.eta) {
    const [hours, minutes] = store.selectedTime?.group?.start_time
      .split(":")
      .map(Number)

    formData.value = {
      ...formData.value,
      eta: {
        hours,
        minutes,
        seconds: 0,
      },
    }
  }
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
            <p :class="anim(2)" class="mb-0">
              You are one step away from partying at Atlas
              {{
                outlet_id === BEACH_CLUB_OUTLET_ID ? "Beach Club" : "Super Club"
              }}
            </p>
          </div>
          <div class="col-lg-6 position-relative">
            <ReservationStep
              :active="0"
              :class="[
                'd-md-inline-flex justify-content-end float-right d-none',
                anim(3),
              ]"
            />
          </div>
        </div>
        <div class="form-wrapper">
          <div class="row">
            <div class="col-lg-8">
              <PagesReservationComponentsMenu />
              <PagesReservationComponentsForm
                :validate="v$"
                :formData="formData"
                :submitForm="submitForm"
                :nationalityList="store.nationality"
                :dateActive="store.dateActive"
                :sectionActive="store.sectionActive"
              />
            </div>
            <div class="col-lg-4 position-relative">
              <div class="pb-md-down-5">
                <PagesReservationComponentsBookingInfo
                  :selectedDate="store.selectedDate"
                  :selectedSection="store.selectedSection"
                  :selectedSpot="store.selectedSpot"
                  :selectedTime="store.selectedTime"
                  :selectedPackage="store.selectedPackage"
                  :currency="store.currency"
                />
              </div>
            </div>
          </div>
        </div>
        <PagesReservationComponentsStickyCheckOut
          :dateActive="store.dateActive"
          :sectionActive="store.sectionActive"
          :selectedSection="store.selectedSection"
          :selectedTime="store.selectedTime"
          :selectedPackage="store.selectedPackage"
          :currency="store.currency"
          :formData="formData"
          :submitForm="submitForm"
        />
      </div>
    </section>
  </div>
</template>
