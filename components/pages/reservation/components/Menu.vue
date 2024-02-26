<script setup lang="ts">
import { useModal } from "vue-final-modal"
import dayjs from "dayjs"

import ModalDate from "@/components/global/modal-reservation-date.vue"
import ModalSection from "@/components/global/modal-reservation-section.vue"
import ModalSpot from "@/components/global/modal-reservation-spot.vue"
import ModalPackage from "@/components/global/modal-reservation-package.vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"

const [target, anim] = useScrollAnim("fadeInUp")
const store = useReservation()

// ==================== DEFINE MODAL ====================
const { open: openDate, close: closeDate } = useModal({
  component: ModalDate,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeDate()
      },
      onSelect(val: any) {
        store.clickDate(val)
        closeDate()
      },
    }
  }),
})

const { open: openSection, close: closeSection } = useModal({
  component: ModalSection,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeSection()
      },
      onSelect(val: any) {
        store.clickSection(val)
        closeSection()
      },
    }
  }),
})

const { open: openSpot, close: closeSpot } = useModal({
  component: ModalSpot,
  attrs: computed(() => {
    return {
      onConfirm() {
        closeSpot()
      },
      onSelect(val: any) {
        // store.clickSpot(val)
        closeSpot()
      },
    }
  }),
})

const { open: openPackage, close: closePackage } = useModal({
  component: ModalPackage,
  attrs: computed(() => {
    return {
      onConfirm() {
        closePackage()
      },
      onSelect(val: any) {
        store.clickPackage(val)
        closePackage()
      },
    }
  }),
})
// ==================== DEFINE MODAL ====================

// ==================== DEFINE STATE ====================
const menuList = computed(() => [
  {
    title: store.selectedDate.date
      ? dayjs(store.selectedDate.date).format("ddd, DD MMM YYYY")
      : "DATE",
    desc: store.selectedDate.date
      ? "DATE"
      : "Max 7-day booking window from today",
    func: () => openDate(),
    selected: store.selectedDate,
    active: store.dateActive,
    buttonText: "DATE",
  },
  {
    title: store?.selectedSection?.id
      ? store?.selectedSection?.name
      : "Section",
    desc: store?.selectedSection?.id
      ? store?.selectedSection?.table_section?.name
      : "Pick your spot to enjoy the view & party",
    func: () => openSection(),
    selected: store.selectedSection,
    selectedSpot: store.selectedSpot,
    active: store.sectionActive,
    buttonText: "SECTION",
  },
  {
    title: store.selectedPackage.id
      ? store.selectedPackage.name
      : "Package (Optional)",
    desc: store.selectedPackage.id
      ? "PACKAGE"
      : "Pick the most suitable package for you",
    func: () => openPackage(),
    selected: store.selectedPackage.id,
    isSectionSelected: !store.selectedSection.id,
    active: store.packageActive,
    buttonText: "PACKAGE",
  },
])
// ==================== DEFINE STATE ====================
</script>

<template>
  <ul class="reservation-plan" ref="target" :class="anim(4)">
    <li
      v-for="(item, i) in menuList"
      class="plan-item"
      :class="[item.active, item.isSectionSelected ? 'disabled' : '']"
      :key="i"
    >
      <div class="menu-asset">
        <img
          src="/img/reservation/img_reservation-menu.png"
          class="img-fluid menu-gfx"
          alt="gfx"
        />
      </div>
      <div class="col-left">
        <div class="check-wrapper">
          <i class="air ai-check" />
        </div>
        <div class="row">
          <div class="col-12 title-col">
            <h4 class="mb-0 text-uppercase">
              {{ item.title }}
            </h4>
            <span v-if="item.selectedSpot?.name" class="table-id">
              {{ item.selectedSpot.name }}
            </span>
          </div>
          <div class="col-12">
            <p class="mb-0">{{ item.desc }}</p>
          </div>
        </div>
      </div>
      <div class="col-right">
        <AntiButton
          v-if="item.active === 'active table'"
          variant="outline-primary"
          class-name="btn-block"
          @click="() => openSpot()"
        >
          Choose your Spot
        </AntiButton>
        <AntiButton
          variant="outline-primary"
          class-name="btn-block mt-0"
          @click="item.func"
        >
          {{ item.active ? `Edit` : `Choose ${item.buttonText}` }}
        </AntiButton>
      </div>
      <div class="info-section">
        <span> <i class="air ai-info-circle" /> Choose Section First </span>
      </div>
    </li>
  </ul>
</template>
