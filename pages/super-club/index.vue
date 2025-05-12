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

const _page = usePage()
const _home = useHome()
const _event = useEvents()
const _section = useSection()
const _menu = useMenu()
const _offer = useOffers()

const pagedata: any = await _page.getPage(NIGHT_CLUB_OUTLET_ID, "home")

const dayPassData: any = await _home.getDayPass(NIGHT_CLUB_OUTLET_ID)
const announcementData: any = await _home.getAnnoncement(NIGHT_CLUB_OUTLET_ID)
const sectionData: any = await _section.getSection(NIGHT_CLUB_OUTLET_ID, true)
const eventData: any = await _event.getFeatured(NIGHT_CLUB_OUTLET_ID)
const offerData: any = await _offer.getFeatured(NIGHT_CLUB_OUTLET_ID)
const menusData: any = await _menu.getMenuFeatured({
  outlet_id: NIGHT_CLUB_OUTLET_ID,
  is_bar: 0,
  is_visible_web: 1,
})

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})

// ==================== DEFINE MODAL ====================
const { open: openMaintenance, close: closeMaintenance } = useModal({
  component: ModalMaintenance,
  attrs: computed(() => {
    return {
      data: announcementData,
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
  if (announcementData.is_active) {
    setTimeout(() => {
      openMaintenance()
    }, 2000)
  }
})
</script>

<template>
  <div>
    <h1 class="d-none">ATLAS SUPER CLUB BALI</h1>
    <PagesHomeBanner
      v-if="pagedata"
      id-scroll="event"
      :data="homeBannerData(pagedata)"
    />
    <PagesHomeUpcomingEvents
      v-if="eventData"
      :data="homeEventsData(eventData)"
    />
    <PagesHomeSpecialOffers
      v-if="offerData"
      :data="homeOffersData(offerData)"
    />
    <PagesHomeRsvp
      v-if="sectionData"
      :data="homeRsvpData(sectionData)"
      theme="dark"
    />
    <!-- <PagesAboutMap :data="homeMapData()" /> -->
    <PagesHomeMenu v-if="menusData" :data="homeMenuData(menusData)" />
    <PagesHomeHwStore />
    <PagesHomeAccess v-if="dayPassData" :data="homeAccessData(dayPassData)" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>
