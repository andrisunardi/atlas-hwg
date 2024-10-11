<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import { handleValidMembershipDate } from "@/utils/Utils"

const [target, anim] = useScrollAnim()
const isSubmiting = ref(false)

definePageMeta({
  layout: "reservation",
  middleware: "auth-protection",
})

const router = useRouter()

const _page = usePage()
const authApi = useAuth()
const _membership = useMembership()

const document = await _page.getDocument("membership-terms-and-conditions")

const tempSelected = computed(() => _membership.tempSelectMembership)
const tempDuration = computed(() => _membership.tempSelectDuration)
const accountInfo = computed(() => authApi.accountInfo)

const currentExp = accountInfo?.value?.current_membership?.end

// ==================== DEFINE FUNCTION ====================
const handleSubmit = async () => {
  isSubmiting.value = true
  const submitRes = await _membership.handleSubscribeSubmit(
    tempSelected.value.id,
    tempDuration.value.duration
  )

  if (submitRes) {
    dataLayer({ ecommerce: null }) // Clear the previous ecommerce object.
    dataLayer({
      event: "begin_package_checkout",
      content_variant: tempSelected?.value?.name,
      content_duration: tempDuration?.value?.duration_text,
      button_click: "Proceed To Payment",
      ecommerce: {
        currency: "IDR",
        value: tempDuration?.value?.price, //'without quotation mark & plain number without 1000 separator',
        userEmail: accountInfo.value?.email,
        items: [
          {
            item_id: "001",
            item_name: tempSelected?.value?.name,
            affiliation: "Atlas Beach Club",
            coupon: "None",
            currency: "IDR",
            discount: "None", //'without quotation mark',
            index: 1, //'increase for each item in list',
            item_brand: "Atlas Beach Club",
            item_list_id: "booking_form_membership",
            item_list_name: "Booking From Membership",
            item_variant: tempSelected?.value?.name,
            price: tempDuration?.value?.price, //'without quotation mark & plain number without 1000 separator',
            quantity: 1, //'without quotation mark'
          },
        ],
      },
    })

    window.open(submitRes.invoice_url, "_blank")
    router.push(`/account/membership/subscribe/payment/${submitRes.id}`)
  }

  isSubmiting.value = false
  // if (submitRes) window.location.href = submitRes
}

const handleSubscribeDataLayer = () => {
  dataLayer({ ecommerce: null }) // Clear the previous ecommerce object.
  dataLayer({
    event: "view_confirm_purchase",
    content_title: "Confirm Your Purchase",
    content_variant: tempSelected?.value?.name,
    content_duration: tempDuration?.value?.duration_text,
    button_click: "Subscribe",
    ecommerce: {
      currency: "IDR",
      value: tempDuration?.value?.price, //'without quotation mark & plain number without 1000 separator',
      userEmail: accountInfo.value?.email,
      items: [
        {
          item_id: "001",
          item_name: tempSelected?.value?.name,
          affiliation: "Atlas Beach Club",
          coupon: "None",
          currency: "IDR",
          discount: "None", //'without quotation mark',
          index: 1, //'increase for each item in list',
          item_brand: "Atlas Beach Club",
          item_list_id: "confirm_purchase_membership",
          item_list_name: "Confirm Purchase Membership",
          item_variant: tempSelected?.value?.name,
          price: tempDuration?.value?.price, //'without quotation mark & plain number without 1000 separator',
          quantity: 1, //'without quotation mark'
        },
      ],
    },
  })
}

onMounted(() => {
  handleSubscribeDataLayer()
})

// ==================== DEFINE FUNCTION ====================
</script>

<template>
  <section class="sc-reservation-landing sc-reservation-confirm" ref="target">
    <div class="container-fluid">
      <div :class="[anim(1), 'mb-4']">
        <AntiButton variant="link" link="/account/membership/subscribe">
          <i class="air ai-chevron-left" />
          <span class="ml-2">Back</span>
        </AntiButton>
      </div>
      <div class="row">
        <div class="col-lg-6">
          <h1 :class="['reservation-title mb-4', anim(1)]">
            CONFIRM YOUR PURCHASE
          </h1>
        </div>
      </div>
      <div class="row">
        <div class="offset-lg-1 col-lg-5 order-md-last position-relative">
          <div class="subscribe-summary bg-white" :class="anim(2)">
            <h6 class="text-uppercase">Summary</h6>
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h6
                  v-if="tempSelected.name"
                  class="font-weight-normal text-uppercase mb-0"
                >
                  {{ tempSelected.name }}
                </h6>
                <p
                  v-if="tempDuration.duration_text"
                  class="mb-0 font-size-14px"
                >
                  {{ tempDuration.duration_text }}
                </p>
              </div>
              <div>
                <h6 v-if="tempDuration.price" class="text-uppercase">
                  IDR{{ formatPrice(tempDuration.price) }}
                </h6>
              </div>
            </div>
            <div
              v-if="tempDuration.price"
              class="d-flex justify-content-between"
            >
              <h6 class="font-weight-normal text-uppercase">Total</h6>
              <h5 class="text-secondary">
                IDR{{ formatPrice(tempDuration.price) }}
              </h5>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="my-3" :class="anim(4)">
            <h5 class="text-uppercase mb-3">Your Purchase</h5>
            <div class="d-flex mb-3">
              <NuxtImg
                loading="lazy"
                v-if="tempSelected.banner_url"
                :src="tempSelected.banner_url"
                class="subscribe-thumbnail aspect-circle"
                alt="thumbnail"
              />
              <div class="ml-3">
                <p class="text-uppercase mb-0">
                  {{ tempDuration.duration_text }}
                </p>
                <h5 class="text-uppercase">{{ tempSelected.name }}</h5>
              </div>
            </div>
            <div class="d-flex">
              <NuxtImg
                loading="lazy"
                :src="`/img/reservation/img_reservation-time.svg`"
                alt="calendar"
                class="img-fluid mr-1"
              />
              <p class="mb-0">
                VALID UNTIL:
                {{
                  handleValidMembershipDate(
                    tempDuration.duration,
                    currentExp
                  ).format("DD MMMM YYYY")
                }}
              </p>
            </div>
          </div>
          <div :class="['contact-details mb-4', anim(5)]">
            <h5 class="text-uppercase mb-3">CONTACT DETAILS</h5>

            <p v-if="accountInfo.name" class="mb-1 font-weight-bold">
              {{ accountInfo.name }}
            </p>
            <p v-if="accountInfo.phone" class="mb-0">{{ accountInfo.phone }}</p>
            <p v-if="accountInfo.email" class="mb-0">{{ accountInfo.email }}</p>
            <p v-if="accountInfo?.nationality?.name" class="mb-0">
              {{ accountInfo?.nationality?.name }}
            </p>
          </div>
          <div class="mb-3" :class="[anim(9)]">
            <p class="mb-0">
              By proceeding to payment, I agree to
              <AntiButton
                variant="link"
                target="_blank"
                class="tnc-button"
                :link="document?.file_url"
              >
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
