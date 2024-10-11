<script setup>
definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})
const router = useRoute()
const slug = router.params.slug.toString()
</script>

<template>
  <div>
    <AntiBreadcrumb
      class="pb-3"
      :noRootUrl="true"
      :path="`/account/my-reservation/${slug}/reschedule`"
    />
    <h2 class="text-uppercase text-secondary">Reschedule Booking</h2>
    <div class="reservation-item">
      <div class="item-body">
        <div class="d-flex">
          <NuxtImg
            loading="lazy"
            src="/img/about/img_about-collaborate-2.jpg"
            class="item-thumbnail img-fluid mr-3"
            alt="thumbnail"
          />
          <div>
            <p class="mb-0 text-muted">Atlas Beach Club</p>
            <p class="mb-0 text-uppercase">Mid Section (Up to 4 People)</p>
            <h5 class="mb-0">Regular B (MS-14)</h5>
          </div>
        </div>
      </div>
      <div class="item-footer">
        <div class="footer-left">
          <div class="reservation-info">
            <div class="pr-2">
              <NuxtImg
                loading="lazy"
                :src="`/img/reservation/img_reservation-calendar.svg`"
                alt="calendar"
                class="img-fluid"
              />
            </div>
            <div>
              <p class="mb-0">Sun, 14 December 2023</p>
              <p class="mb-0 text-gray-500 font-size-14px">
                Special Performance: R3HAB
              </p>
            </div>
          </div>
          <div class="reservation-info">
            <div class="pr-2">
              <NuxtImg
                loading="lazy"
                :src="`/img/reservation/img_reservation-time.svg`"
                alt="calendar"
                class="img-fluid"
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
      </div>
    </div>
  </div>
</template>
