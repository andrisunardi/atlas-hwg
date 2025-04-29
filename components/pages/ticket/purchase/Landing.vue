<script setup lang="ts">
import { useVuelidate } from "@vuelidate/core"
import {
  required,
  email,
  minLength,
  maxLength,
  helpers as vuelidateHelpers,
} from "@vuelidate/validators"

import { useScrollAnim } from "@/hooks/useScrollAnim"

import { isEmpty } from "lodash"
import type { TicketContent, TicketMenu } from "~/models/Ticket"
import type { FormDisplay } from "~/utils/types/Reservation"
import moment from "moment"

const { ticketContentData } = defineProps<{
  ticketContentData?: TicketContent
}>()

// ==================== DEFINE STATE ====================
const [target, anim] = useScrollAnim("fadeInUp")

const toast = useNuxtApp()?.$toast

const router = useRouter()
const ticketStore = useTicket()
const authApi = useAuth()

const renderMenu = ref(false)
const accountInfo = computed(() => authApi.accountInfo)

const { withMessage } = vuelidateHelpers

await ticketStore.getNationality()

// ==================== DEFINE STATE ====================

// ==================== DEFINE FORM ====================
const currentForm = ticketStore.formData

const formData = reactive({
  name: currentForm.name || "",
  mobileNumber: currentForm.mobileNumber || "",
  date: currentForm.date || "",
  email: currentForm.email || "",
  nationality: currentForm.nationality || "",
  eta: currentForm.eta || "",
  message: currentForm.message || "",
})

const rules = {
  name: {
    required: withMessage("Name is required", required),
    minLength: withMessage("Name must be at least 6 characters", minLength(6)),
    maxLength: withMessage(
      "Name must be shorter than 50 characters",
      maxLength(50)
    ),
  },
  mobileNumber: {
    required: withMessage("Mobile number is required", required),
    minLength: withMessage(
      "Mobile number must be at least 10 digits",
      minLength(10)
    ),
    maxLength: withMessage(
      "Mobile number must be at most 20 digits",
      maxLength(20)
    ),
  },
  date: {
    required: withMessage("Date is required", required),
  },
  email: {
    required: withMessage("Email is required", required),
    email: withMessage("Must be a valid email address", email),
  },
  nationality: {
    required: withMessage("Nationality is required", required),
  },
  eta: {
    required: withMessage("ETA is required", required),
  },
  message: {
    maxLength: withMessage(
      "Message can’t exceed 300 characters",
      maxLength(300)
    ),
  },
}
const v$ = useVuelidate(rules, formData)
// ==================== DEFINE FORM ====================

// ==================== DEFINE FUNCTION ====================
const handleSaveFormInput = () => {
  ticketStore.submitForm(formData)
}

const submitForm = async () => {
  v$.value.$touch() // Trigger validation

  if (v$.value.$pending || v$.value.$error) {
    const [firstError] = v$.value.$errors

    toast.error(`<b>${firstError.$message}</b>`)
    return
  }

  const formSendData: FormDisplay = formData ?? ticketStore.formData
  const etaMinuteLength = formSendData.eta?.minutes?.toString().length

  const sendData = {
    ticket_template_id: ticketStore.$state.ticket_id,
    date_of_birth: moment(formSendData.date).format("YYYY-MM-DD"),
    name: formSendData.name,
    phone: formSendData.mobileNumber,
    email: formSendData.email,
    nationality_id: formSendData.nationality.id,
    eta: `${formSendData.eta?.hours}:${
      etaMinuteLength === 1
        ? `0${formData.eta?.minutes}`
        : formData.eta?.minutes
    }`,
    notes: formSendData.message,
    items: ticketStore.ticketItems?.map((item: TicketMenu) => {
      return {
        item_id: item?.id,
        quantity: item?.qty,
      }
    }),
  }

  const submitForm = await ticketStore.handleProceed(sendData)
  ticketStore.submitForm(formData)

  if (submitForm.payment.invoice_url) {
    ticketStore.$reset()
    window.location.href = submitForm.payment.invoice_url
    setTimeout(() => {
      router.go(0)
    }, 1000)
  }

  ecomDataLayer({
    event: "book_ticket",
    ...sendData,
  })
}
// ==================== DEFINE FUNCTION ====================

// ==================== DEFINE LIFESYCLE ====================
onMounted(async () => {
  renderMenu.value = true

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
      eta: { hours: 10, minutes: 0, seconds: 0 },
      message: "",
    }

    Object.assign(formData, getFormData)
  }

  // for datalayer
  const dateTracker = useCookie<boolean>("dateTracker")
  dateTracker.value = false
})

// ==================== DEFINE LIFESYCLE ====================
</script>

<template>
  <div>
    <section
      v-if="renderMenu"
      class="sc-purchase-ticket-landing remove-chat-widget"
      ref="target"
    >
      <div class="container-fluid">
        <div class="form-wrapper">
          <div class="row">
            <div class="col-lg-8">
              <PagesTicketPurchaseComponentsForm
                :validate="v$"
                :formData="formData"
                :submitForm="submitForm"
              />
            </div>
            <div class="col-lg-4 position-relative">
              <div class="pb-md-down-5">
                <PagesTicketPurchaseComponentsBookingInfo
                  :ticketContentData="ticketContentData"
                  :handleSaveFormInput="handleSaveFormInput"
                />
              </div>
            </div>
          </div>
        </div>
        <PagesTicketPurchaseComponentsStickyCheckOut :submitForm="submitForm" />
      </div>
    </section>
  </div>
</template>
