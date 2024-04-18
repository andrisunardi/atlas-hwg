<script setup lang="ts">
import { offersBannerData, offersPromoData } from "@/data/beach-club/offers"

const _offer = useOffers()
const _page = usePage()

const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(BEACH_CLUB_OUTLET_ID, "offers")
  pagedata.value = getPage

  _offer.getList(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="Offers | Atlas Beach Fest" />
    <PagesOffersBanner v-if="pagedata" :data="offersBannerData(pagedata)" />
    <PagesOffersPromos :data="offersPromoData(_offer)" />
  </div>
</template>
