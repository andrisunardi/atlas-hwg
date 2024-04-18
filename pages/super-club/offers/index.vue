<script setup lang="ts">
import { offersBannerData, offersPromoData } from "@/data/super-club/offers"

definePageMeta({
  layout: "dark",
})
const _offer = useOffers()
const _page = usePage()

const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "offers")
  pagedata.value = getPage

  _offer.getList(NIGHT_CLUB_OUTLET_ID)
})
</script>

<template>
  <div>
    <AntiSeo title="Offers | Atlas Beach Fest" />
    <PagesOffersBanner v-if="pagedata" :data="offersBannerData(pagedata)" />
    <PagesOffersPromos :data="offersPromoData(_offer)" />
  </div>
</template>
