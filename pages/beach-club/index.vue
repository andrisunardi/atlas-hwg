<script setup lang="ts">
import { useModal } from "vue-final-modal"

import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"

import ModalMaintenance from "@/components/global/modal-maintenance.vue"

import {
  homeBannerData,
  homeEventsData,
  homeOffersData,
  homeRsvpData,
  homeAccessData,
  homeMenuData,
} from "@/data/beach-club"
import { Announcement } from "composables/useHome"

// ======================== FETCH DATA ===========================
const _page = usePage()
const _home = useHome()
const _event = useEvents()
const _section = useSection()
const _offer = useOffers()
const _menu = useMenu()

const pagedata: any = await _page.getPage(BEACH_CLUB_OUTLET_ID, "home")
const dayPassData: any = await _home.getDayPass(BEACH_CLUB_OUTLET_ID)
const announcementData: any = await _home.getAnnoncement(BEACH_CLUB_OUTLET_ID)
const sectionData: any = await _section.getSection(BEACH_CLUB_OUTLET_ID)
const eventData: any = await _event.getFeatured(BEACH_CLUB_OUTLET_ID)
const offerData: any = await _offer.getFeatured(BEACH_CLUB_OUTLET_ID)
const menuData: any = await _menu.getMenuFeatured(BEACH_CLUB_OUTLET_ID)
// ======================== FETCH DATA ===========================

// ======================== SEO ===========================
useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// ======================== SEO ===========================

// ======================== FETCH DATA ===========================

// ======================== SEO ===========================
useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// ======================== SEO ===========================

// ======================== FETCH DATA ===========================

// ======================== SEO ===========================
useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// ======================== SEO ===========================

// ==================== DEFINE MODAL ====================
const { open: openMaintenance, close: closeMaintenance } = useModal({
  component: ModalMaintenance,
  attrs: computed(() => {
    return {
      data: announcementData,
      onConfirm() {
        closeMaintenance()
      },
    }
  }),
})

watchEffect(() => {
  if (announcementData.is_active) {
    setTimeout(() => {
      openMaintenance()
    }, 2000)
  }
})
// ==================== DEFINE MODAL ====================
</script>
<template>
  <div>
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
    <PagesHomeRsvp v-if="sectionData" :data="homeRsvpData(sectionData)" />
    <!-- <PagesAboutMap :data="homeMapData()" /> -->
    <PagesHomeMenu v-if="menuData" :data="homeMenuData(menuData)" />
    <PagesHomeAccess v-if="dayPassData" :data="homeAccessData(dayPassData)" />
    <!-- <PagesHomeGallery :data="homeGalleryData()" /> -->
  </div>
</template>

<style></style>
