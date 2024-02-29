<script setup>
import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"

import ReservationStep from "@/components/global/reservation-step.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"

// ==================== DEFINE STATE ====================
const { outlet_id } = defineProps({
  outlet_id: {
    type: Number,
    required: true,
  },
})

const router = useRouter()
const store = useReservation()
const [target, anim] = useScrollAnim("fadeInUp")
const renderMenu = ref(false)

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
  router.push(
    `/${
      outlet_id === BEACH_CLUB_OUTLET_ID ? "beach-club" : "night-club"
    }/reservation/confirm`
  )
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
