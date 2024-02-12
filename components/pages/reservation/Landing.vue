<script setup>
import { useModal } from "vue-final-modal"
import dayjs from "dayjs"

import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"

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
              <PagesReservationComponentsMenu :data="menuList" />
              <PagesReservationComponentsForm
                :validate="v$"
                :formData="formData"
                :submitForm="submitForm"
                :nationalityList="store.nationality"
              />
            </div>
            <div class="col-lg-4 position-relative">
              <PagesReservationComponentsBookingInfo
                :selectedDate="store.selectedDate"
                :selectedSection="store.selectedSection"
                :currency="store.currency"
              />
            </div>
          </div>
        </div>
        <PagesReservationComponentsStickyCheckOut
          :dateActive="store.dateActive"
          :sectionActive="store.sectionActive"
          :selectedSection="store.selectedSection"
          :currency="store.currency"
          :submitForm="submitForm"
        />
      </div>
    </section>
  </div>
</template>
