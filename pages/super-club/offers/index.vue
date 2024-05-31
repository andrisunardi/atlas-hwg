<script setup lang="ts">
import { offersBannerData, offersPromoData } from "@/data/super-club/offers"

definePageMeta({
  layout: "dark",
})

useSeoMeta({
  title: "Offers | Atlas Beach Fest",
})

const _offer = useOffers()
const _page = usePage()

const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "offers")
const offerList = await _offer.getList(NIGHT_CLUB_OUTLET_ID)
</script>

<template>
  <div>
    <PagesOffersBanner v-if="pagedata" :data="offersBannerData(pagedata)" />
    <PagesOffersPromos :data="offersPromoData(offerList)" />
  </div>
</template>
