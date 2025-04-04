<script setup lang="ts">
import { useVuelidate } from "@vuelidate/core"
import { required, email, minLength, maxLength } from "@vuelidate/validators"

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

const router = useRouter()
const ticketStore = useTicket()
const authApi = useAuth()

const renderMenu = ref(false)
const accountInfo = computed(() => authApi.accountInfo)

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
  name: { required, minLength: minLength(6), maxLength: maxLength(50) },
  mobileNumber: {
    required,
    minLength: minLength(10),
    maxLength: maxLength(20),
  },
  date: { required },
  email: { required, email },
  nationality: { required },
  eta: { required },
  message: { maxLength: maxLength(300) },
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
    // If there are pending validations or errors, don't submit the form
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
    window.open(submitForm.payment.invoice_url, "_blank")
    router.go(0)
  }
  // ecomDataLayer({
  //   event: "add_to_cart",
  //   date_visit: store.selectedDate.date,
  //   spot_visit: `${store.selectedSection.name} (${store.selectedSpot.name})`,
  //   addon_package: store.selectedPackage.name || undefined,
  //   ecommerce: {
  //     currency: "IDR",
  //     value:
  //       store.selectedTime.price + parseInt(store.selectedPackage.price || 0),
  //     coupon: "None",
  //     userEmail: store.formData.email,
  //     items: [
  //       {
  //         item_id: store.selectedTime.id,
  //         item_name: `${store.selectedSection.name} (${store.selectedSpot.name})`,
  //         affiliation:
  //           outlet_id === BEACH_CLUB_OUTLET_ID
  //             ? "Atlas Beach Club"
  //             : "Atlas Super Club",
  //         coupon: "None",
  //         currency: "IDR",
  //         discount: "None", //'without quotation mark',
  //         index: 1, //'increase for each item in list',
  //         item_brand:
  //           outlet_id === BEACH_CLUB_OUTLET_ID
  //             ? "Atlas Beach Club"
  //             : "Atlas Super Club",
  //         item_list_id: localStorage.getItem("item_reserve"), // booking_from_header_reserve, etc
  //         item_list_name: localStorage.getItem("item_name"), // Booking From Header Reserve, etc
  //         item_variant: store.selectedTime.group.name,
  //         price:
  //           store.selectedTime.price +
  //           parseInt(store.selectedPackage.price || 0), //'without quotation mark & plain number without 1000 separator',
  //         quantity: 1, //'without quotation mark'
  //       },
  //     ],
  //   },
  // })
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
