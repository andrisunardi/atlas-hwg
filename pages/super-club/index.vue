<script setup lang="ts">
import { useModal } from "vue-final-modal"

import { NIGHT_CLUB_OUTLET_ID } from "~/utils/Constants"

import ModalMaintenance from "@/components/global/modal-maintenance.vue"

import {
  homeBannerData,
  homeEventsData,
  homeMenuData,
  homeRsvpData,
  // homeMapData,
  homeAccessData,
  // homeGalleryData,
  homeOffersData,
} from "@/data/super-club"

definePageMeta({
  layout: "dark",
})

const _page = usePage()
const _home = useHome()
const _controller = useEvents()
const _section = useSection()
const _menu = useMenu()
const _offer = useOffers()

const getPage = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "home")

await _home.getDayPass(NIGHT_CLUB_OUTLET_ID)
await _home.getAnnoncement(NIGHT_CLUB_OUTLET_ID)
await _section.getSection(NIGHT_CLUB_OUTLET_ID)
await _controller.getFeatured(NIGHT_CLUB_OUTLET_ID)
await _offer.getFeatured(NIGHT_CLUB_OUTLET_ID)
await _menu.getMenuFeatured(NIGHT_CLUB_OUTLET_ID)

// ==================== DEFINE MODAL ====================
const { open: openMaintenance, close: closeMaintenance } = useModal({
  component: ModalMaintenance,
  attrs: computed(() => {
    return {
      onConfirm() {
        _home.resetAnnouncment()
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
</script>

<template>
  <div>
    <AntiSeo />
    <PagesHomeBanner
      v-if="getPage"
      id-scroll="event"
      :data="homeBannerData(getPage)"
    />
    <PagesHomeUpcomingEvents :data="homeEventsData(_controller)" />
    <PagesHomeSpecialOffers :data="homeOffersData(_offer)" />
    <PagesHomeRsvp :data="homeRsvpData(_section)" theme="dark" />
    <!-- <PagesAboutMap :data="homeMapData()" /> -->
    <PagesHomeMenu :data="homeMenuData(_menu)" />
    <PagesHomeAccess :data="homeAccessData(_home.dayPass)" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>
