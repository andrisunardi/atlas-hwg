<script setup lang="ts">
import VueSocialSharing from "vue-social-sharing"

import moment, { Moment } from "moment-timezone"

import { dataLayer, outletLink } from "~/utils/Utils"

const router = useRouter()
const route = useRoute()

const _event = useEvents()
const _reservation = useReservation()

// const isSuperClub = router.currentRoute.value.path.includes("super-club")
const outlet_id = useCookie<number>("outlet_id")
// const pageData = ref(_event.eventDetail)
const isSubmiting = ref(false)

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

  dataLayer({
    event: "Click_Sofa_477594907087579",
    meta_event: "Click_Sofa",
  })

  dataLayer({
    event: "Click_Daybed_477594907087579",
    meta_event: "Click_Daybed",
  })

  dataLayer({
    event: "Click_Sofa_7246300868616716289",
    tiktok_trigger_event: "Click_Sofa",
  })
  dataLayer({
    event: "Click_Daybed_7246300868616716289",
    tiktok_trigger_event: "Click_Daybed",
  })

  localStorage.setItem("item_reserve", "click_reserve_event")
  localStorage.setItem("item_name", "Click Reserve Event")

  await _reservation.clickEventTracker(id)

  const eventReservation = await _reservation.clickDateFromEvent(
    outlet_id.value,
    moment(momentDate).format("YYYY-MM-DD")
  )

  if (eventReservation) {
    _reservation.$reset()
    _reservation.clickDate(eventReservation)
    router.push(`/${outletLink(route.path)}/reservation`)
    isSubmiting.value = false
  }
}

onMounted(() => {
  shareUrl.value = window.location.href

  // meta
  dataLayer({
    event: "PageView_Event_477594907087579",
    meta_event: "PageView_Event",
  })
  // tiktok
  dataLayer({
    event: "PageView_Event_7246300868616716289",
    tiktok_trigger_event: "PageView_Event",
  })
})
</script>

<template>
  <section class="sc-whatson-detail">
    <div class="container">
      <AntiBreadcrumb
        v-if="_event.eventDetail.title"
        :path="`/${
          outlet_id === BEACH_CLUB_OUTLET_ID ? 'beach-club' : 'super-club'
        }/events/${_event.eventDetail.title}`"
      />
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
        <!-- <img
          :src="`/img/common/img_gfx-right-modal${
            isSuperClub === true ? '-dark' : ''
          }.png`"
          class="img-fluid img-gfx"
          alt="gfx"
        /> -->
        <div class="container modal-container h-100">
          <div class="row row-5">
            <div class="col-md-5 col-xl-6 col-left">
              <AntiRatioImage
                v-if="_event.eventDetail.img"
                :src="_event.eventDetail.img"
                alt="Alan Walker"
                ratio="r-1-1"
                class="img-fluid my-3 my-md-0"
              />
            </div>
            <div class="col-md-7 col-xl-6 col-right">
              <h2 v-if="_event.eventDetail.title" class="events-title mb-0">
                {{ _event.eventDetail.title }}
              </h2>
              <div class="date-wrapper">
                <h4 v-if="_event.eventDetail.label" class="date">
                  {{ _event.eventDetail.label }}
                </h4>
                <p v-if="_event.eventDetail?.outlet" class="place">
                  {{ _event.eventDetail?.outlet }}
                </p>
              </div>
              <div class="body-wrapper">
                <p v-if="_event.eventDetail?.description" class="mb-0">
                  {{ _event.eventDetail?.description }}
                </p>
                <div class="mb-2">
                  <AntiButton
                    v-if="_event.eventDetail.watch_teaser"
                    variant="link-alt"
                    :link="_event.eventDetail.watch_teaser"
                  >
                    Watch Teaser
                  </AntiButton>
                </div>
                <div
                  class="mb-2"
                  v-if="_event.eventDetail?.terms_and_condition"
                >
                  <h6 class="text-muted">TERMS & CONDITIONS</h6>
                  <div v-html="_event.eventDetail?.terms_and_condition" />
                </div>
                <div class="music-list">
                  <a
                    v-if="_event.eventDetail?.youtube"
                    :href="_event.eventDetail?.youtube"
                    target="_blank"
                    @click="
                      () =>
                        dataLayer({
                          event: 'click_social',
                          button_click: 'Youtube',
                          content_title: _event.eventDetail.title,
                        })
                    "
                  >
                    <img
                      src="/img/common/img-icon-youtube.svg"
                      class="img-fluid mr-2"
                      alt="Youtube"
                    />
                  </a>
                  <a
                    v-if="_event.eventDetail?.spotify"
                    :href="_event.eventDetail?.spotify"
                    target="_blank"
                    @click="
                      () =>
                        dataLayer({
                          event: 'click_social',
                          button_click: 'Spotify',
                          content_title: _event.eventDetail.title,
                        })
                    "
                  >
                    <img
                      src="/img/common/img-icon-spotify.svg"
                      class="img-fluid mr-2"
                      alt="Spotify"
                    />
                  </a>
                  <a
                    v-if="_event.eventDetail?.apple_music"
                    :href="_event.eventDetail?.apple_music"
                    target="_blank"
                    @click="
                      () =>
                        dataLayer({
                          event: 'click_social',
                          button_click: 'Apple Music',
                          content_title: _event.eventDetail.title,
                        })
                    "
                  >
                    <img
                      src="/img/common/img-icon-music.svg"
                      class="img-fluid"
                      alt="Apple Music"
                    />
                  </a>
                </div>
                <div
                  v-if="_event.eventDetail?.credit_description"
                  class="credit-info mt-3"
                >
                  <i class="air ai-info-circle mr-1" />
                  <span v-html="_event.eventDetail?.credit_description" />
                </div>
                <div class="mb-3 mt-4">
                  <AntiButton
                    v-if="_event.eventDetail.is_reserved"
                    variant="primary"
                    class="btn-block mb-2"
                    @click="
                      () => {
                        handleReserve(
                          _event.eventDetail.title,
                          _event.eventDetail.label,
                          _event.eventDetail.date,
                          _event.eventDetail.id
                        )
                      }
                    "
                  >
                    <span v-if="!isSubmiting">Book a Sofa</span>
                    <div v-if="isSubmiting" class="ai-spin-anim">
                      <i class="ail ai-spinner-third" />
                    </div>
                  </AntiButton>
                  <AntiButton
                    v-if="
                      _event.eventDetail.button_name &&
                      _event.eventDetail.button_link
                    "
                    :link="_event.eventDetail.button_link"
                    target="_blank"
                    variant="primary"
                    class="btn-block mb-2"
                  >
                    <span>{{ _event.eventDetail.button_name }}</span>
                  </AntiButton>
                  <AntiButton
                    v-if="_event.eventDetail.general_admission_url"
                    variant="primary"
                    class="btn-ga btn-block"
                    :link="_event.eventDetail.general_admission_url"
                    target="_blank"
                    @click="
                      () =>
                        dataLayer({
                          event: 'click_reserve_event_general',
                          content_title: _event.eventDetail.title,
                          button_click: 'General Admission',
                        })
                    "
                  >
                    <span>General Admission</span>
                  </AntiButton>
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
                      :title="`${_event.eventDetail.title} - Atlas Beach Fest`"
                    >
                      <img
                        class="img-fluid"
                        :src="
                          outlet_id === BEACH_CLUB_OUTLET_ID
                            ? item.icon
                            : item.iconAlt
                        "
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
  </section>
</template>
