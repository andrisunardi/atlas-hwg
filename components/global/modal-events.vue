<script setup lang="ts">
import { useModal, VueFinalModal } from "vue-final-modal"
import { dataLayer, outletLink } from "@/utils/Utils"
import moment, { Moment } from "moment-timezone"
import ModalEventLayout from "./modal-event-layout.vue"

const emit = defineEmits<{
  (e: "confirm"): void
  (e: "submit"): void
}>()

const { type } = defineProps<{
  type?: string
}>()

const router = useRouter()
const route = useRoute()
const page = usePage()
const outlet_id = page.getOutletId

const isSuperClub = computed(() => route.path.includes("super-club"))

const isSubmiting = ref(false)

const store = useEvents()
const _reservation = useReservation()

const { selectedEvent } = store

const { open, close } = useModal({
  component: ModalEventLayout,
  attrs: computed(() => {
    return {
      img: selectedEvent?.general_admission_image_url || "",
      onClose() {
        close()
      },
    }
  }),
})

const onSubmit = () => {
  dataLayer({
    event: "choose_date_event",
    content_title: selectedEvent.title,
    date: moment(selectedEvent.event_date).format("YYYY-MM-DD"),
  })
  // meta
  dataLayer({
    event: "choose_date_event_477594907087579",
    meta_event: "choose_date_event",
  })
  // tiktok
  dataLayer({
    event: "choose_date_event_7246300868616716289",
    tiktok_trigger_event: "choose_date_event",
  })
  emit("submit")
}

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
</script>

<template>
  <VueFinalModal
    class="modal modal-atlas"
    content-class="modal-atlas-wrapper"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="close">
      <AntiButton variant="" @click="emit('confirm')">
        <i class="ail ai-times" />
      </AntiButton>
    </div>
    <div class="modal-body-wrapper">
      <NuxtImg
        loading="lazy"
        :src="`/img/common/img_gfx-right-modal${
          isSuperClub === true ? '-dark' : ''
        }.png`"
        class="img-fluid img-gfx"
        alt="gfx"
      />
      <div class="container modal-container h-100">
        <div class="row row-5">
          <div class="col-md-5 col-left">
            <AntiRatioImage
              v-if="
                selectedEvent.img ||
                selectedEvent.image_detail_url ||
                selectedEvent.image_url
              "
              :src="
                selectedEvent.img ||
                selectedEvent.image_detail_url ||
                selectedEvent.image_url
              "
              alt="Thumbnail"
              ratio="r-1-1"
              class="img-fluid my-3 my-md-0"
            />
          </div>
          <div class="col-md-6 col-right">
            <h2
              v-if="selectedEvent.title || selectedEvent.name"
              class="events-title mb-0"
            >
              {{ selectedEvent.title || selectedEvent.name }}
            </h2>
            <div class="date-wrapper">
              <h4 v-if="selectedEvent.label" class="date">
                {{ selectedEvent.label }}
              </h4>
              <p v-if="selectedEvent?.outlet" class="place">
                {{ selectedEvent?.outlet }}
              </p>
            </div>
            <div class="body-wrapper">
              <p
                v-if="selectedEvent?.description"
                class="mb-0"
                v-html="selectedEvent?.description"
              />
              <div class="mb-2">
                <AntiButton
                  v-if="selectedEvent.watch_teaser"
                  variant="link-alt"
                  :link="selectedEvent.watch_teaser"
                >
                  Watch Teaser
                </AntiButton>
              </div>
              <div class="mb-2" v-if="selectedEvent?.terms_and_condition">
                <h6 class="text-muted">TERMS & CONDITIONS</h6>
                <div v-html="selectedEvent?.terms_and_condition" />
              </div>
              <div class="music-list">
                <a
                  v-if="selectedEvent?.youtube"
                  :href="selectedEvent?.youtube"
                  target="_blank"
                  @click="
                    () =>
                      dataLayer({
                        event: 'click_social',
                        button_click: 'Youtube',
                        content_title: selectedEvent.title,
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
                  v-if="selectedEvent?.spotify"
                  :href="selectedEvent?.spotify"
                  target="_blank"
                  @click="
                    () =>
                      dataLayer({
                        event: 'click_social',
                        button_click: 'Spotify',
                        content_title: selectedEvent.title,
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
                  v-if="selectedEvent?.apple_music"
                  :href="selectedEvent?.apple_music"
                  target="_blank"
                  @click="
                    () =>
                      dataLayer({
                        event: 'click_social',
                        button_click: 'Apple Music',
                        content_title: selectedEvent.title,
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
                v-if="selectedEvent?.credit_description"
                class="credit-info mt-3"
              >
                <i class="air ai-info-circle mr-1" />
                <span v-html="selectedEvent?.credit_description" />
                <!-- {{ selectedEvent.credit || 100 }}% of your payment will be
                included as credits for your purchases during the event -->
              </div>
              <div class="row mb-3 mt-4">
                <div
                  v-if="selectedEvent?.general_admission_image_url"
                  :class="
                    selectedEvent?.general_admission_image_url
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
                    selectedEvent?.general_admission_image_url
                      ? 'col-md-7'
                      : 'col-12'
                  "
                >
                  <AntiButton
                    v-if="selectedEvent.is_reserved"
                    variant="primary"
                    class="btn-block mb-2"
                    @click="
                      () => {
                        if (type === 'reservation') {
                          onSubmit()
                        } else {
                          handleReserve(
                            selectedEvent.title,
                            selectedEvent.label,
                            selectedEvent.date,
                            selectedEvent.id
                          )
                        }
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
                    v-if="selectedEvent.button_name"
                    variant="primary"
                    class="btn-block mb-2"
                    :link="selectedEvent.button_link"
                  >
                    <span>{{ selectedEvent.button_name }}</span>
                  </AntiButton>
                  <AntiButton
                    v-if="selectedEvent.general_admission_url"
                    variant="primary"
                    class="btn-ga btn-block"
                    :link="selectedEvent.general_admission_url"
                    target="_blank"
                    @click="
                      () =>
                        dataLayer({
                          event: 'click_reserve_event_general',
                          content_title: selectedEvent.title,
                          button_click: 'General Admission',
                        })
                    "
                  >
                    <span>
                      General Admission
                      {{ !isSuperClub ? " & VIP Tickets" : "" }}
                    </span>
                  </AntiButton>
                </div>
              </div>
              <!-- <div
                v-if="props.type === 'multiple-date'"
                class="multiple-events"
              >
                <h6 class="text-muted mb-3">RESERVE YOUR TICKET</h6>
                <ul class="list-event">
                  <li v-for="(item, i) in events" class="event-item" :key="i">
                    <div class="event-left">
                      <div class="circle-date">
                        <span class="month">{{ item.monthDate }}</span>
                        <span class="date">{{ item.dayDate }}</span>
                      </div>
                      <div class="event-body">
                        <h4 class="mb-1 text-secondary text-uppercase">
                          {{ item.date }}
                        </h4>
                        <p class="font-size-14px mb-0">
                          {{ item.place }}
                        </p>
                        <AntiButton
                          variant="primary"
                          class-name="d-md-none btn-block mt-2"
                          :link="item.button.link"
                          @click="
                            dataLayer({
                              content_title: title,
                              content_date: item.date,
                            })
                          "
                        >
                          {{ item.button.text }}
                        </AntiButton>
                      </div>
                    </div>
                    <div class="event-right d-none d-md-block">
                      <AntiButton
                        variant="primary"
                        :link="item.button.link"
                        @click="
                          dataLayer({
                            content_title: title,
                            content_date: item.date,
                          })
                        "
                      >
                        {{ item.button.text }}
                      </AntiButton>
                    </div>
                  </li>
                </ul>
              </div> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
