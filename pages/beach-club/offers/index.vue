<script setup lang="ts">
import { offersBannerData, offersPromoData } from "@/data/beach-club/offers"
</script>

<template>
  <div>
    <AntiSeo title="Offers" />
    <PagesOffersBanner :data="offersBannerData()" />
    <PagesOffersPromos :data="offersPromoData()" />
  </div>
</template>
