<script setup>
definePageMeta({
  layout: "desty",
})

const _page = usePage()
const _event = useEvents()
const _offer = useOffers()

const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "go")
const eventData = await _event.getFeatured(NIGHT_CLUB_OUTLET_ID)
const offerData = await _offer.getFeatured(NIGHT_CLUB_OUTLET_ID)

// ======================== SEO ===========================
useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// ======================== SEO ===========================
</script>

<template>
  <div>
    <PagesDestyBanner
      video="/video/desty/desty-cover-super.mp4#t=0.1"
      title1="The Biggest"
      title2="Night Club"
      title3="in Bali"
    />
    <PagesDestyEventList :data="eventData" />
    <PagesDestyOffersList :data="offerData" />
  </div>
</template>
