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
      :poster="pagedata.image_url"
      :video="pagedata.video_url"
      :subtitle="pagedata.sub_title"
      :headlines="pagedata.headlines"
    />
    <PagesDestyEventList btnText="Get me a daybed" :data="eventData" />
    <PagesDestyOffersList :data="offerData" />
  </div>
</template>
