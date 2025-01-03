<script setup>
definePageMeta({
  layout: "desty",
})

const _page = usePage()
const _event = useEvents()
const _offer = useOffers()

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "go")
const eventData = await _event.getFeatured(BEACH_CLUB_OUTLET_ID)
const offerData = await _offer.getFeatured(BEACH_CLUB_OUTLET_ID)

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
      poster="/img/desty/img-poster-beach-club.jpg"
      video="/video/desty/desty-cover.mp4#t=0.1"
      title1="The Biggest"
      title2="Beach Club"
      title3="in the World"
    />
    <PagesDestyEventList btnText="Get me a daybed" :data="eventData" />
    <PagesDestyOffersList :data="offerData" />
  </div>
</template>
