<script setup>
definePageMeta({
  layout: "reservation",
})

// ======================== SEO ===========================
const _page = usePage()
const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "reservation")

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})

// ======================== SEO ===========================
</script>

<template>
  <div class="overflow-hidden">
    <h1 class="d-none">
      RESERVATION & BOOKING SYSTEM AT ATLAS SUPER CLUB BALI
    </h1>
    <PagesReservationLanding />
  </div>
</template>
