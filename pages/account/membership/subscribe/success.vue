<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import moment from "moment-timezone"

definePageMeta({
  layout: "reservation",
  middleware: "auth-protection",
})

const route = useRoute()
const [target, anim] = useScrollAnim()

const authApi = useAuth()
const _membership = useMembership()

const accountInfo = computed(() => authApi.accountInfo)
const data = await _membership.handleSuccessPayment(String(route.query.id))

onMounted(() => {
  dataLayer({ ecommerce: null }) // Clear the previous ecommerce object.
  dataLayer({
    event: "purchase",
    content_duration: data?.membership?.duration_text,
    payment_method: data?.payment?.type_text,
    transaction_id: data?.payment?.transaction_id,
    ecommerce: {
      currency: "IDR",
      value: data?.payment.amount, //'without quotation mark & plain number without 1000 separator'
      transaction_id: data?.payment?.transaction_id,
      coupon: "None", //If not available set None,
      userEmail: accountInfo.value?.email,
      items: [
        {
          item_id: "001",
          item_name: data?.membership.package.name,
          affiliation: "Atlas Beach Club",
          coupon: "None",
          currency: "IDR",
          discount: "None", //'without quotation mark',
          index: 1, //'increase for each item in list',
          item_brand: "Atlas Beach Club",
          item_list_id: "booking_form_membership",
          item_list_name: "Booking From Membership",
          item_variant: data?.membership.package.name,
          price: data?.payment.amount, //'without quotation mark & plain number without 1000 separator',
          quantity: 1, //'without quotation mark'
        },
      ],
    },
  })
})
</script>

<template>
  <AntiCover
    img="/img/home/about/Atlas-Beach-Fest.jpg"
    img-height="h-vh-100"
    content-max-width="w-vw-100"
    title=""
    label=""
    text=""
    class-name="sc-reservation-success"
    img-overlay="20"
    theme="test"
  >
    <div class="success-wrapper" ref="target">
      <div class="row h-100 align-items-center">
        <div class="col-md-6 col-left mb-4 mb-md-5">
          <h6 :class="['text-uppercase text-white', anim(1)]">
            Payment Successful
          </h6>
          <h1 :class="['success-title', anim(2)]">
            can’t wait to <br />
            see you!
          </h1>
          <p :class="['text-white', anim(3)]">
            We’ve sent your booking details to <b>{{ accountInfo.email }} </b>,
            but you can also see your booking by logging in to your Fly HWG App.
            See you soon!
          </p>
          <div class="row">
            <div class="col-md-5">
              <AntiButton
                variant="primary"
                :class-name="['px-5 mb-3 btn-block', anim(4)]"
                link="/account/membership"
                @click="
                  () => {
                    dataLayer({
                      event: 'after_payment_options',
                      button_click: 'My Membership', // Show My Vouchers
                    })
                  }
                "
              >
                My Membership
              </AntiButton>
            </div>
            <div class="col-md-5">
              <AntiButton
                variant="outline-primary"
                :class-name="['btn-block', anim(4)]"
                link="/account/my-voucher"
                @click="
                  () => {
                    dataLayer({
                      event: 'after_payment_options',
                      button_click: 'Show My Vouchers', // Show My Vouchers
                    })
                  }
                "
              >
                Show My Vouchers
              </AntiButton>
            </div>
          </div>
        </div>
        <div class="offset-md-1 col-md-5">
          <div class="booking-info">
            <h6 class="booking-title mb-3">Your Booking</h6>
            <div class="booking-detail">
              <div class="booking-list mb-3">
                <div class="booking-item">
                  <div class="col-left w-100">
                    <div class="w-100px">
                      <AntiRatioImage
                        :src="data?.membership?.package?.banner_url"
                        class-name="img-fluid"
                        ratio="r-1-1"
                        alt="image"
                      />
                    </div>
                    <div class="body-wrapper w-100">
                      <p class="font-size-14px text-uppercase mb-1">
                        {{ data?.membership.duration_text }}
                      </p>
                      <h5 class="mb-1 text-uppercase">
                        {{ data?.membership?.package?.name }}
                      </h5>
                    </div>
                  </div>
                </div>
              </div>

              <div class="booking-place-time">
                <div class="place-time-item">
                  <NuxtImg
                    loading="lazy"
                    :src="`/img/reservation/img_reservation-time.svg`"
                    alt="calendar"
                    class="img-fluid"
                  />
                  <p class="mb-0 text-uppercase">
                    Valid Until:
                    {{ moment(data?.end).format("DD MMMM YYYY") }}
                  </p>
                </div>
              </div>

              <div>
                <hr class="my-4" />
                <div class="booking-total mb-1">
                  <h5 class="font-weight-normal mb-0">Total</h5>
                  <h4 class="mb-0">
                    IDR{{ formatPrice(data?.membership?.price) }}
                  </h4>
                </div>
                <div class="d-flex justify-content-end">
                  <p class="mb-0 font-size-14px text-success">
                    Paid Via
                    <span class="text-uppercase">{{
                      data?.payment?.type_text
                    }}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AntiCover>
</template>
