<script setup lang="ts">
import { useModal } from "vue-final-modal"
import moment from "moment-timezone"

import ModalDate from "@/components/global/modal-reservation-date.vue"
import ModalSection from "@/components/global/modal-reservation-section.vue"
// import ModalPackage from "@/components/global/modal-reservation-package.vue"

import { dataLayer, outletLink } from "@/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"

const [target, anim] = useScrollAnim("fadeInUp")

const route = useRoute()
const router = useRouter()
const store = useReservation()

const page = usePage()

const isSuperClub = computed(() => route.path.includes("super-club"))
// ==================== DEFINE MODAL ====================
const { open: openDate, close: closeDate } = useModal({
  component: ModalDate,
  attrs: computed(() => {
    return {
      onConfirm() {
        router.push({ query: {} })
        closeDate()
      },
      async onSelect(val: any) {
        await router.push({ query: {} })

        if (store?.selectedTime?.id) {
          page.handleToast(
            "warning",
            `<b>The spot selection was adjusted due to the date change to ${moment(
              val.date
            ).format("DD MMMM")}. Please choose your spot again.`
          )

          store.clickSection({})
          store.clickSpot({})
          store.clickTime({})
        }

        if (
          store.selectedDate.date !== val.date &&
          val.date === "2024-12-31" &&
          store.selectedSection.id
        ) {
          page.handleSendToast(
            "warning",
            `<b>The selected section has been reset due to recent date changes.</b>`
          )
          store.clickSection({})
          store.clickSpot({})
        }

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
        // store.resetFullscreen()
        closeSection()
        router.push(`/${outletLink(route.path)}/reservation`)
      },
      onSelect(val: any) {
        store.clickSection(val)
        closeSection()
        router.push(`/${outletLink(route.path)}/reservation`)
      },
    }
  }),
})

// const { open: openPackage, close: closePackage } = useModal({
//   component: ModalPackage,
//   attrs: computed(() => {
//     return {
//       onConfirm() {
//         closePackage()
//       },
//       onSelect(val: any) {
//         store.clickPackage(val)
//         // meta
//         dataLayer({
//           event: "choose_package_477594907087579",
//           meta_event: "choose_package",
//         })
//         // tiktok
//         dataLayer({
//           event: "choose_package_7246300868616716289",
//           tiktok_trigger_event: "choose_package",
//         })
//         closePackage()
//       },
//     }
//   }),
// })
// ==================== DEFINE MODAL ====================

// ==================== DEFINE STATE ====================
const menuList = computed(() => [
  {
    title: store.selectedDate.date
      ? moment(store.selectedDate.date).format("ddd, DD MMM YYYY")
      : "DATE",
    desc: store.selectedDate.date
      ? "DATE"
      : "Max 180-day booking window from today",
    func: () => {
      router.push({ query: { ck: "popup-choose-date" } })
      openDate()
      dataLayer({
        event: "click_date",
        button_click: store.dateActive ? "EDIT" : "CHOOSE DATE",
      })
      dataLayer({
        event: "click_date_477594907087579",
        meta_event: "Clicks_Date",
      })
      dataLayer({
        event: "click_date_7246300868616716289",
        tiktok_trigger_event: "click_date",
      })
    },
    specialPerformance: store.selectedDate.event?.name,
    selected: store.selectedDate,
    active: store.dateActive,
    buttonText: store.dateActive ? "EDIT" : "CHOOSE DATE",
    icon: `/img/reservation/icon/calendar${
      isSuperClub.value ? "-super" : ""
    }.svg`,
  },
  {
    title: store?.selectedSection?.id
      ? store?.selectedSection?.name
      : "Section",
    desc: store?.selectedSection?.id
      ? store?.selectedSection?.table_section?.name
      : "Pick your spot to enjoy the view & party",
    func: () => {
      console.log("llklll")

      openSection()
      router.push({ query: { ck: "popup-choose-section" } })
      dataLayer({
        event: "click_section",
        button_click: store.sectionActive ? "EDIT" : "CHOOSE SECTION",
      })
      // meta
      dataLayer({
        event: "click_section_477594907087579",
        meta_event: "Clicks_Section",
      })
      // tiktok
      dataLayer({
        event: "click_section_7246300868616716289",
        tiktok_trigger_event: "click_section",
      })
    },
    selected: store.selectedSection,
    selectedSpot: store.selectedSpot,
    active: store.sectionActive,
    buttonText: store.sectionActive ? "EDIT" : "CHOOSE SECTION",
    icon: `/img/reservation/icon/location${
      isSuperClub.value ? "-super" : ""
    }.svg`,
  },
  // {
  //   title: store.selectedPackage.id ? store.selectedPackage.name : "Package",
  //   desc: store.selectedPackage.id
  //     ? "PACKAGE"
  //     : "Pick the most suitable package for you",
  //   func: () => {
  //     openPackage()
  //     // meta
  //     dataLayer({
  //       event: "click_package_477594907087579",
  //       meta_event: "click_package",
  //     })
  //     // tiktok
  //     dataLayer({
  //       event: "click_package_7246300868616716289",
  //       tiktok_trigger_event: "click_package",
  //     })
  //   },
  //   selected: store.selectedPackage.id,
  //   isSectionSelected: true,
  //   active: store.packageActive,
  //   buttonText: "COMING SOON",
  //   icon: `/img/reservation/icon/bottle${
  //     isSuperClub.value ? "-super" : ""
  //   }.svg`,
  // },
])
// ==================== DEFINE STATE ====================

// ==================== DEFINE LIFECYCLE ====================
onMounted(async () => {
  if (route.query.section) {
    setTimeout(() => {
      openSection()
    }, 1000)
  }
})

watchEffect(async () => {
  if (page.getOutletId) {
    await store.getTableSection(
      isSuperClub.value ? NIGHT_CLUB_OUTLET_ID : BEACH_CLUB_OUTLET_ID,
      store?.selectedDate?.date
    )
  }
})

watchEffect(() => {
  if (menuList.value[0]?.active && menuList.value[1]?.active) {
    setTimeout(() => {
      const targetElement = document.getElementById("form-reservation")

      if (targetElement) {
        const targetRect = targetElement.getBoundingClientRect()
        const scrollTopPosition = window.scrollY + targetRect.top - 250
        window.scrollTo({ top: scrollTopPosition, behavior: "smooth" })

        // useNuxtApp()?.$toast["warning"](
        //   `<div class="d-flex"><NuxtImg loading="lazy" src="/img/common/img_icon-time.svg" class="img-fluid mr-1" alt="icon" /><div><b>YOU’RE ALMOST THERE</b><br /><span class='font-size-14px'>Fill in your details to secure your booking</span></div></div>`,
        //   { icon: false }
        // )
      }
    }, 500)
  }
})
// ==================== DEFINE LIFECYCLE ====================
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
        <NuxtImg
          loading="lazy"
          src="/img/reservation/img_reservation-menu.png"
          class="img-fluid menu-gfx"
          alt="gfx"
        />
      </div>
      <div class="col-left">
        <div class="check-wrapper">
          <i class="air ai-check" />
        </div>
        <div class="icon-wrapper">
          <NuxtImg
            loading="lazy"
            :src="item.icon"
            class="img-fluid"
            alt="icon"
          />
        </div>
        <div class="row">
          <div class="col-12 title-col">
            <h2 class="h4 mb-0 text-uppercase">
              {{ item.title }}
            </h2>
            <span v-if="item.selectedSpot?.name" class="table-id">
              {{ item.selectedSpot.name }}
            </span>
          </div>
          <div class="col-12">
            <p class="mb-0">{{ item.desc }}</p>
          </div>
          <div v-if="item.specialPerformance" class="col-12 special-col">
            <p class="mb-0 text-uppercase">
              Special Performance: {{ item.specialPerformance }}
            </p>
          </div>
        </div>
      </div>
      <div v-if="item.buttonText" class="col-right">
        <AntiButton
          :variant="item.active ? 'outline-primary' : 'primary'"
          class-name="btn-block mt-0"
          @click="item.func"
        >
          {{ item.buttonText }}
        </AntiButton>
      </div>
    </li>
  </ul>
</template>
