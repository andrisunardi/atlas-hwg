<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import moment from "moment-timezone"

definePageMeta({
  layout: "reservation",
  middleware: "auth-protection",
})

const [target, anim] = useScrollAnim()

const _membership = useMembership()

const getPaymentInfo = await _membership.handleSuccessPayment()

console.log("getPaymentInfo", getPaymentInfo)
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
            We’ve sent your booking details to <b>dummy@gmail.com </b>, but you
            can also see your booking by logging in to your Fly HWG App. See you
            soon!
          </p>
          <div class="row">
            <div class="col-md-5">
              <AntiButton
                variant="primary"
                :class-name="['px-5 mb-3 btn-block', anim(4)]"
                link="/account/membership"
              >
                My Membership
              </AntiButton>
            </div>
            <div class="col-md-5">
              <AntiButton
                variant="outline-primary"
                :class-name="['btn-block', anim(4)]"
                link="/account/my-voucher"
              >
                Show My Vouchers
              </AntiButton>
            </div>
          </div>
        </div>
        <div class="offset-md-1 col-md-5">
          <div class="booking-info">
            <h6 class="booking-title mb-0">Your Booking</h6>
            <div class="booking-detail">
              <div class="booking-place-time py-3">
                <div class="place-time-item">
                  <img
                    :src="`/img/reservation/icon/location.svg`"
                    alt="location"
                    class="img-fluid"
                  />
                  <p class="mb-0">Category Outlet Name</p>
                </div>
                <div class="place-time-item">
                  <img
                    :src="`/img/reservation/icon/calendar.svg`"
                    alt="calendar"
                    class="img-fluid"
                  />
                  <p class="mb-0">
                    {{ moment().format("ddd, DD MMMM YYYY") }}
                  </p>
                </div>
                <div class="place-time-item">
                  <img
                    :src="`/img/reservation/img_reservation-time.svg`"
                    alt="calendar"
                    class="img-fluid"
                  />
                  <p class="mb-0">1st (10:00 - 12:00)</p>
                </div>
              </div>
              <div class="booking-list mb-3">
                <div class="booking-item">
                  <div class="col-left w-100">
                    <div class="w-100px">
                      <AntiRatioImage
                        src="https://customer-api-files.s3.ap-southeast-3.amazonaws.com/atlas/user/YRPb9s1J67iLc4ge5oRg4wtIsza00ZzNYWrjW3Dv.webp"
                        class-name="img-fluid"
                        ratio="r-1-1"
                        alt="image"
                      />
                    </div>
                    <div class="body-wrapper w-100">
                      <p class="font-size-14px text-uppercase mb-1">
                        MID SECTION (FOR 4 PEOPLE)
                      </p>
                      <h5 class="mb-1">
                        TABLE NAME
                        <span> (Detail Name) </span>
                      </h5>
                      <h5 class="mb-1">Package Name</h5>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <hr class="my-4" />
                <div class="booking-total mb-1">
                  <h5 class="font-weight-normal mb-0">Subtotal</h5>
                  <h4 class="mb-0">IDR 400.000</h4>
                </div>
                <div class="d-flex justify-content-end">
                  <p class="mb-0 font-size-14px text-success">
                    Paid Via
                    <span class="text-uppercase">Bca</span>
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
