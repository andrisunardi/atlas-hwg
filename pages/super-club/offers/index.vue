<script setup lang="ts">
import { offersBannerData, offersPromoData } from "@/data/super-club/offers"

const _offer = useOffers()
const _page = usePage()

const pagedata = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "offers")
const offerList = await _offer.getList(NIGHT_CLUB_OUTLET_ID)

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
</script>

<template>
  <div>
    <h1 class="d-none">SPECIAL OFFERS AT ATLAS SUPER CLUB BALI</h1>
    <PagesOffersBanner v-if="pagedata" :data="offersBannerData(pagedata)" />
    <PagesOffersPromos :data="offersPromoData(offerList)" />
  </div>
</template>
