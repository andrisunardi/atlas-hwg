<script setup>
definePageMeta({
  layout: "reservation",
})
</script>

<template>
  <div>
    <section class="sc-reservation-success py-main">
      <div class="container h-100">
        <div class="success-wrapper">
          <div class="row h-100 align-items-center mt-5 mt-md-0">
            <div class="col-md-6 col-left">
              <h6 class="text-uppercase">Payment Successful</h6>
              <h1 class="success-title">
                can’t wait to <br />
                see you!
              </h1>
              <p>
                We’ve sent your booking details to <b>jennifer@gmail.com</b>,
                but you can also see your booking by logging in to your Fly HWG
                App. See you soon!
              </p>
              <AntiButton variant="primary" class-name="px-5">
                Back to Home
              </AntiButton>
            </div>
            <div class="offset-md-1 col-md-5">
              <div class="booking-info">
                <h6 class="booking-title mb-0">Your Booking</h6>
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
                    <div class="place-time-item">
                      <img
                        src="/img/reservation/img_reservation-calendar.svg"
                        alt="calendar"
                        class="img-fluid"
                      />
                      <p class="mb-0">Sun, 14 December 2023</p>
                    </div>
                  </div>
                  <div class="booking-list">
                    <div class="booking-item mb-3">
                      <div class="col-left w-100">
                        <AntiImage
                          src="/img/reservation/img_reservation-booking.jpg"
                          class-name="img-fluid"
                          alt="image"
                        />
                        <div class="body-wrapper w-100">
                          <p class="font-size-14px mb-1">
                            MID SECTION (FOR 4 PEOPLE)
                          </p>
                          <h5 class="mb-1">Regular B (MS-14)</h5>
                          <div class="w-100 d-flex justify-content-between">
                            <p class="font-size-14px mb-0">x1</p>
                            <p class="font-size-14px mb-0 d-md-none">
                              IDR4.000.000
                            </p>
                          </div>
                        </div>
                      </div>
                      <div class="col-right d-none d-md-block">
                        <h5 class="font-weight-normal mb-0">IDR4.000.000</h5>
                      </div>
                    </div>
                  </div>
                  <div class="booking-total mb-3">
                    <h5 class="font-weight-normal mb-0">Subtotal**</h5>
                    <h4 class="text-secondary mb-0">IDR.4.000.000</h4>
                  </div>
                  <hr class="my-4" />
                  <div class="booking-total mb-3">
                    <h5 class="font-weight-normal mb-0">Down Payment</h5>
                    <h4 class="mb-0">IDR.2.000.000</h4>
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
    </section>
  </div>
</template>
