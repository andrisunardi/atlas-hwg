<script setup>
definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})
</script>

<template>
  <div class="account-reservation">
    <h1 class="mb-3 mb-md-5 text-uppercase text-secondary">My Reservation</h1>
    <ul class="reservation-list">
      <li>
        <div class="reservation-status">
          <div class="mr-3">
            <div class="d-flex">
              <span class="pr-1"><i class="ail ai-info-circle" /></span>
              <div>
                <p class="mb-0">Proceed to payment to safe your spot</p>
                <span class="text-danger d-md-none font-weight-bold"
                  >05:00</span
                >
              </div>
            </div>
          </div>
          <div class="status-pay">
            <span class="text-danger d-md-block d-none font-weight-bold">
              05:00
            </span>
            <span class="text-gray-200">|</span>
            <nuxt-link
              href="/account/my-reservation/test"
              class="btn p-0 text-secondary whitespace-nowrap"
            >
              PAY NOW <i class="air ai-angle-right pl-2" />
            </nuxt-link>
          </div>
        </div>
        <nuxt-link href="/account/my-reservation/test">
          <div class="reservation-item">
            <div class="item-body">
              <div class="d-md-flex">
                <img
                  src="/img/about/img_about-collaborate-2.jpg"
                  class="item-thumbnail img-fluid mb-3 mb-md-0 mr-3"
                  alt="thumbnail"
                />
                <div>
                  <p class="mb-0 text-muted">Atlas Beach Club</p>
                  <p class="mb-0 text-uppercase">
                    Mid Section (Up to 4 People)
                  </p>
                  <h5 class="mb-0">Regular B (MS-14)</h5>
                </div>
              </div>
              <div>
                <div class="item-status">
                  <span>Waiting for Payment</span>
                </div>
              </div>
            </div>
            <div class="item-footer">
              <div class="footer-left">
                <div class="reservation-info">
                  <div class="pr-2">
                    <img
                      :src="`/img/reservation/img_reservation-calendar.svg`"
                      alt="calendar"
                      class="img-fluid mb-2"
                    />
                  </div>
                  <div class="info-text">
                    <p class="mb-0">Sun, 14 December 2023</p>
                    <p class="mb-0 text-gray-500 font-size-14px">
                      Special Performance: R3HAB
                    </p>
                  </div>
                </div>
                <div class="reservation-info">
                  <div class="pr-2">
                    <img
                      :src="`/img/reservation/img_reservation-time.svg`"
                      alt="calendar"
                      class="img-fluid mb-2"
                    />
                  </div>
                  <div>
                    <p class="mb-0">1st Half (10am - 4pm)</p>
                    <p class="mb-0 text-gray-500 font-size-14px">
                      Special Performance: R3HAB
                    </p>
                  </div>
                </div>
              </div>
              <div class="footer-right mt-md-0 mt-4">
                <h5 class="mb-0">IDR2.000.000</h5>
                <p class="mb-0 text-secondary text-uppercase font-size-12px">
                  Paid with BCA VA
                </p>
              </div>
            </div>
          </div>
        </nuxt-link>
        <!-- <div
          class="d-flex justify-content-center align-items-center flex-column"
        >
          <h6 class="text-gray-200 text-uppercase text-center">
            WELL, YOU HAVE no RESERVATION YET, but...
          </h6>
          <h2 class="h1 text-gray-400 text-uppercase text-center">
            Grab the limited <br />
            spots now
          </h2>
          <AntiButton variant="primary" class-name="px-5">Reserve</AntiButton>
        </div> -->
      </li>
    </ul>
  </div>
</template>
