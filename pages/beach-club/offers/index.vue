<script setup lang="ts">
import { offersBannerData, offersPromoData } from "@/data/beach-club/offers"

useSeoMeta({
  title: "Offers | Atlas Beach Fest",
})

const _offer = useOffers()
const _page = usePage()

const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "offers")
const offerList = await _offer.getList(BEACH_CLUB_OUTLET_ID)
</script>

<template>
  <div>
    <PagesOffersBanner v-if="pagedata" :data="offersBannerData(pagedata)" />
    <PagesOffersPromos :data="offersPromoData(offerList)" />
  </div>
</template>
