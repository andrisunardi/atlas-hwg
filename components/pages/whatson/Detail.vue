<script setup lang="ts">
import moment, { Moment } from "moment-timezone"
import { useModal } from "vue-final-modal"
import { dataLayer, outletLink } from "~/utils/Utils"

import { useIntersectionObserver } from "@vueuse/core"

import ModalEventLayout from "@/components/global/modal-event-layout.vue"

const { data } = defineProps<{ data: any }>()

const target = ref(null)
const hideStickyButton = ref(false)

const router = useRouter()
const route = useRoute()

const isSuperClub = computed(() => route.path.includes("super-club"))
const _reservation = useReservation()
const page = usePage()
const outlet_id = page.getOutletId

const isSubmiting = ref(false)

const { open, close } = useModal({
  component: ModalEventLayout,
  attrs: computed(() => {
    return {
      img: data?.general_admission_image_url || "",
      onClose() {
        close()
      },
    }
  }),
})

const shareUrl = ref("")
const socialShare = [
  {
    name: "facebook",
    icon: "/img/social/img_social-facebook-primary.svg",
    iconAlt: "/img/social/img_social-facebook-white.svg",
  },
  {
    name: "whatsapp",
    icon: "/img/social/img_social-whatsapp-primary.svg",
    iconAlt: "/img/social/img_social-whatsapp-white.svg",
  },
  {
    name: "twitter",
    icon: "/img/social/img_social-x-primary.svg",
    iconAlt: "/img/social/img_social-x-white.svg",
  },
]

const handleReserve = async (
  title: any,
  date: string,
  momentDate: Moment,
  id: number
) => {
  isSubmiting.value = true
  dataLayer({
    event: "click_reserve_event",
    content_title: title,
    content_date: date,
  })

  localStorage.setItem("item_reserve", "click_reserve_event")
  localStorage.setItem("item_name", "Click Reserve Event")

  // await _reservation.clickEventTracker(id)

  const eventReservation = await _reservation.clickDateFromEvent(
    outlet_id,
    moment(momentDate).format("YYYY-MM-DD")
  )

  if (eventReservation) {
    _reservation.$reset()
    _reservation.clickDate(eventReservation)
    router.push(`/${outletLink(route.path)}/reservation`)
    isSubmiting.value = false
  }
}

const { stop } = useIntersectionObserver(
  target,
  ([{ isIntersecting }], observerElement) => {
    hideStickyButton.value = isIntersecting
  },
  { threshold: 0.1 }
)

const listButton = []

onMounted(() => {
  shareUrl.value = window.location.href

  // GADS
  dataLayer({
    event: "PageView_Event_11011976309",
    conversion_label: "oG_-CNLon50YEPXY9YIp",
  })
  // meta
  dataLayer({
    event: "PageView_Event_477594907087579",
    meta_event: "PageView_Event",
  })
  // tiktok
  dataLayer({
    event: "PageView_Event_7246300868616716289",
    tiktok_trigger_event: "PageView",
  })
})

const stickyButtonList = [
  {
    id: 1,
    function: () => {
      handleReserve(data.title, data.label, data.date, data.id)
    },
    label: `Book a Sofa ${!isSuperClub ? "or Daybed" : ""}`,
  },
  {
    id: 2,
    function: () => {
      dataLayer({
        event: "click_reserve_event_general",
        content_title: data.title,
        button_click: "General Admission",
      })
    },
    link: data.general_admission_url,
    class: "btn-ga",
    label: `General Admission ${!isSuperClub ? "& VIP Tickets" : ""}`,
  },
  {
    id: 3,
    link: data.button_link,
    label: data.button_name,
  },
]

const selectedButton = stickyButtonList.find((x) => x.id === data.button_sticky)
</script>

<template>
  <section class="sc-whatson-detail">
    <div class="container">
      <AntiBreadcrumb v-if="data.title" :path="`/events/${data.title}`" />
      <!-- <AntiButton
        variant="link"
        :link="`/${
          outlet_id === NIGHT_CLUB_OUTLET_ID ? 'super-club' : 'beach-club'
        }/events`"
      >
        <i class="air ai-chevron-left" />
        <span class="ml-2">Back</span>
      </AntiButton> -->
      <div class="modal-body-wrapper">
        <!-- <NuxtImg loading="lazy"
          :src="`/img/common/img_gfx-right-modal${
            isSuperClub === true ? '-dark' : ''
          }.png`"
          class="img-fluid img-gfx"
          alt="gfx"
        /> -->
        <div class="modal-container h-100">
          <div class="row row-5">
            <div class="col-md-5 col-xl-6 col-left">
              <AntiRatioImage
                v-if="data.img"
                :src="data.img"
                alt="Image Thumbnail"
                ratio=""
                class="img-fluid my-3 my-md-0"
              />
            </div>
            <div class="col-md-7 col-xl-6 col-right">
              <h1 v-if="data.title" class="events-title mb-0">
                {{ data.title }}
              </h1>
              <div class="date-wrapper">
                <h2 v-if="data.label" class="h4 date">
                  {{ data.label }}
                </h2>
                <h2 v-if="data?.outlet" class="place font-weight-normal">
                  {{ data?.outlet }}
                </h2>
              </div>
              <div class="body-wrapper">
                <div v-if="data?.description" v-html="data?.description" />
                <div class="mb-2">
                  <AntiButton
                    v-if="data.watch_teaser"
                    variant="link-alt"
                    :link="data.watch_teaser"
                  >
                    Watch Teaser
                  </AntiButton>
                </div>
                <div class="mb-2" v-if="data?.terms_and_condition">
                  <h6 class="text-muted">TERMS & CONDITIONS</h6>
                  <div v-html="data?.terms_and_condition" />
                </div>
                <div class="music-list">
                  <a
                    v-if="data?.youtube"
                    :href="data?.youtube"
                    target="_blank"
                    @click="
                      () =>
                        dataLayer({
                          event: 'click_social',
                          button_click: 'Youtube',
                          content_title: data.title,
                        })
                    "
                  >
                    <NuxtImg
                      loading="lazy"
                      src="/img/common/img-icon-youtube.svg"
                      class="img-fluid mr-2"
                      alt="Youtube"
                    />
                  </a>
                  <a
                    v-if="data?.spotify"
                    :href="data?.spotify"
                    target="_blank"
                    @click="
                      () =>
                        dataLayer({
                          event: 'click_social',
                          button_click: 'Spotify',
                          content_title: data.title,
                        })
                    "
                  >
                    <NuxtImg
                      loading="lazy"
                      src="/img/common/img-icon-spotify.svg"
                      class="img-fluid mr-2"
                      alt="Spotify"
                    />
                  </a>
                  <a
                    v-if="data?.apple_music"
                    :href="data?.apple_music"
                    target="_blank"
                    @click="
                      () =>
                        dataLayer({
                          event: 'click_social',
                          button_click: 'Apple Music',
                          content_title: data.title,
                        })
                    "
                  >
                    <NuxtImg
                      loading="lazy"
                      src="/img/common/img-icon-music.svg"
                      class="img-fluid"
                      alt="Apple Music"
                    />
                  </a>
                </div>
                <div
                  v-if="data?.credit_description || data?.credit"
                  class="credit-info mt-3"
                >
                  <i class="air ai-info-circle mr-1" />
                  <span v-html="data?.credit_description" />
                  <span v-if="!data?.credit_description && data?.credit">
                    Your payment is {{ data?.credit }}% credited during your
                    visit.
                  </span>
                </div>
                <div ref="target" class="row mb-3 mt-4">
                  <div
                    v-if="data?.general_admission_image_url"
                    :class="
                      data?.general_admission_image_url
                        ? 'col-md-5 mb-2 mb-md-0'
                        : 'col-12'
                    "
                  >
                    <div class="position-relative bg-secondary h-100">
                      <img
                        src="/img/common/union.svg"
                        class="img-venue-gfx"
                        alt="gfx"
                      />
                      <div class="venue-button">
                        <div class="d-flex align-items-center">
                          <img
                            src="/img/common/img_icon-map.svg"
                            class-name="img-fluid pr-4"
                            alt="map"
                          />
                          <h6 class="mb-0">VENUE LAYOUT</h6>
                        </div>
                        <AntiButton
                          variant="light"
                          class-name="text-dark"
                          @click="open"
                        >
                          View
                        </AntiButton>
                      </div>
                    </div>
                  </div>
                  <div
                    :class="
                      data?.general_admission_image_url ? 'col-md-7' : 'col-12'
                    "
                  >
                    <AntiButton
                      v-if="data.is_reserved"
                      variant="primary"
                      class="btn-block mb-2"
                      @click="
                        () => {
                          handleReserve(
                            data.title,
                            data.label,
                            data.date,
                            data.id
                          )
                        }
                      "
                    >
                      <span v-if="!isSubmiting">
                        Book a Sofa {{ !isSuperClub ? "or Daybed" : "" }}
                      </span>
                      <div v-if="isSubmiting" class="ai-spin-anim">
                        <i class="ail ai-spinner-third" />
                      </div>
                    </AntiButton>
                    <AntiButton
                      v-if="data.button_name && data.button_link"
                      :link="data.button_link"
                      target="_blank"
                      variant="primary"
                      class="btn-block mb-2"
                    >
                      <span>{{ data.button_name }}</span>
                    </AntiButton>
                    <AntiButton
                      v-if="data.general_admission_url"
                      variant="primary"
                      class="btn-ga btn-block"
                      :link="data.general_admission_url"
                      target="_blank"
                      @click="
                        () =>
                          dataLayer({
                            event: 'click_reserve_event_general',
                            content_title: data.title,
                            button_click: 'General Admission',
                          })
                      "
                    >
                      <span>
                        General Admission
                        {{ !isSuperClub ? "& VIP Tickets" : "" }}
                      </span>
                    </AntiButton>
                  </div>
                </div>
              </div>
              <div class="share-wrapper">
                <p class="text-muted text-uppercase font-size-14px mb-2">
                  Share this Event
                </p>
                <ul class="share-list">
                  <li v-for="(item, i) in socialShare" :key="i">
                    <ShareNetwork
                      :network="item.name"
                      :url="shareUrl"
                      :title="`${data.title} - Atlas Beach Fest`"
                    >
                      <NuxtImg
                        loading="lazy"
                        class="img-fluid"
                        :src="!isSuperClub ? item.icon : item.iconAlt"
                        :alt="item.name"
                      />
                    </ShareNetwork>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="selectedButton"
      class="container btn-sticky"
      :class="hideStickyButton ? 'hidden' : ''"
    >
      <div class="row">
        <div class="col-10">
          <AntiButton
            v-if="selectedButton"
            variant="primary"
            class="btn-block mb-2"
            :class="selectedButton.class"
            @click="selectedButton.function"
            :link="selectedButton.link"
          >
            <span v-if="!isSubmiting">
              {{ selectedButton.label }}
            </span>
            <div v-if="isSubmiting" class="ai-spin-anim">
              <i class="ail ai-spinner-third" />
            </div>
          </AntiButton>
        </div>
      </div>
    </div>
  </section>
</template>
