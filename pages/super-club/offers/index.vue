<script setup lang="ts">
import { offersBannerData, offersPromoData } from "@/data/super-club/offers"

definePageMeta({
  layout: "dark",
})
</script>

<template>
  <div>
    <AntiSeo title="Offers | Atlas Beach Fest" />
    <PagesOffersBanner :data="offersBannerData()" />
    <PagesOffersPromos :data="offersPromoData()" />
  </div>
</template>
