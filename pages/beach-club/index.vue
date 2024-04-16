<script setup lang="ts">
import { useModal } from "vue-final-modal"

import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

import ModalMaintenance from "@/components/global/modal-maintenance.vue"

import {
  homeBannerData,
  homeEventsData,
  homeOffersData,
  homeRsvpData,
  // homeMapData,
  // homeGalleryData,
  homeAccessData,
  homeMenuData,
} from "@/data/beach-club"

const _page = usePage()
const _home = useHome()
const _event = useEvents()
const _section = useSection()
const _offer = useOffers()
const _menu = useMenu()

const pagedata = ref(null)

onBeforeMount(async () => {
  const getPage = await _page.getPage(BEACH_CLUB_OUTLET_ID, "home")
  pagedata.value = getPage
})

onMounted(async () => {
  _home.getDayPass(BEACH_CLUB_OUTLET_ID)
  _home.getAnnoncement(BEACH_CLUB_OUTLET_ID)
  _section.getSection(BEACH_CLUB_OUTLET_ID)
  _event.getFeatured(BEACH_CLUB_OUTLET_ID)
  _offer.getFeatured(BEACH_CLUB_OUTLET_ID)
  _menu.getMenuFeatured(BEACH_CLUB_OUTLET_ID)
})

// ==================== DEFINE MODAL ====================
const { open: openMaintenance, close: closeMaintenance } = useModal({
  component: ModalMaintenance,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeMaintenance()
      },
    }
  }),
})

// onMounted(() => {
//   openMaintenance()
// })

watchEffect(() => {
  if (_home.announcement.is_active) {
    setTimeout(() => {
      openMaintenance()
    }, 2000)
  }
})
// ==================== DEFINE MODAL ====================
</script>
<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner
      v-if="pagedata"
      id-scroll="event"
      :data="homeBannerData(pagedata)"
    />
    <PagesHomeUpcomingEvents :data="homeEventsData(_event)" />
    <PagesHomeSpecialOffers :data="homeOffersData(_offer)" />
    <PagesHomeRsvp :data="homeRsvpData(_section)" />
    <!-- <PagesAboutMap :data="homeMapData()" /> -->
    <PagesHomeMenu :data="homeMenuData(_menu)" />
    <PagesHomeAccess :data="homeAccessData(_home.dayPass)" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>

<style></style>
