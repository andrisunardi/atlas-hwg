<script setup lang="ts">
import { offersBannerData, offersPromoData } from "@/data/beach-club/offers"

definePageMeta({
  layout: "dark",
})

const _offer = useOffers()

onMounted(() => {
  _offer.getList(NIGHT_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="Offers | Atlas Beach Fest" />
    <PagesOffersBanner :data="offersBannerData()" />
    <PagesOffersPromos :data="offersPromoData(_offer)" />
  </div>
</template>
