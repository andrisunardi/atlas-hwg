<script setup>
definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const router = useRoute()
const slug = router.params.slug.toString()
</script>

<template>
  <div class="account-reservation-detail">
    <AntiBreadcrumb
      class="pb-3 breadcrumb-account"
      :noRootUrl="true"
      :path="`/account/my-reservation/${slug}`"
    />
    <div class="reservation-status mb-3">
      <div class="mr-3">
        <div class="d-flex">
          <span class="pr-1"><i class="ail ai-info-circle" /></span>
          <div>
            <p class="mb-0">Proceed to payment to safe your spot</p>
            <span class="text-danger d-md-none font-weight-bold">05:00</span>
          </div>
        </div>
      </div>
      <div class="status-pay">
        <span class="text-danger d-md-block d-none font-weight-bold"
          >05:00</span
        >
        <AntiButton variant="primary" class=""> PAY NOW </AntiButton>
      </div>
    </div>
    <div class="detail-wrapper">
      <div class="item-status">
        <span>Waiting for Payment</span>
      </div>
      <div class="detail-item">
        <div class="detail-icon">
          <img
            :src="`/img/reservation/img_reservation-location.svg`"
            alt="calendar"
            class="img-fluid"
          />
        </div>
        <div>
          <p class="mb-0">Atlas Beach Club</p>
        </div>
      </div>
      <div class="detail-item">
        <div class="detail-icon">
          <img
            :src="`/img/reservation/img_reservation-calendar.svg`"
            alt="calendar"
            class="img-fluid"
          />
        </div>
        <div>
          <p class="mb-0">Sun, 14 December 2023</p>
          <p class="mb-0 font-size-14px text-gray-500">
            Special Performance: R3HAB
          </p>
        </div>
      </div>
      <div class="detail-item">
        <div class="detail-icon">
          <img
            :src="`/img/reservation/img_reservation-time.svg`"
            alt="calendar"
            class="img-fluid"
          />
        </div>
        <div>
          <p class="mb-0">1st Half (10am - 4pm)</p>
        </div>
      </div>
      <div class="detail-section my-4">
        <img
          src="/img/about/img_about-collaborate-2.jpg"
          class="section-thumbnail img-fluid"
          alt="thumbnail"
        />
        <div>
          <p class="mb-0 text-uppercase text-gray-500">Mid Section</p>
          <h5>Regular B (MS-14)</h5>
        </div>
      </div>
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h5 class="mb-0 font-weight-normal">Subtotal</h5>
        <h3 class="mb-0 text-secondary">IDR2.000.000</h3>
      </div>
      <hr />
      <div class="mb-4 d-flex justify-content-between align-items-center">
        <h5 class="mb-0 font-weight-normal">Need to be paid</h5>
        <h5 class="mb-0">IDR2.000.000</h5>
      </div>
    </div>
  </div>
</template>
