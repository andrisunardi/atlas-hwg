<script setup lang="ts">
import { offersBannerData, offersPromoData } from "@/data/beach-club/offers"

const _offer = useOffers()

onMounted(() => {
  _offer.getList(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="Offers | Atlas Beach Fest" />
    <PagesOffersBanner :data="offersBannerData()" />
    <PagesOffersPromos :data="offersPromoData(_offer)" />
  </div>
</template>
