<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"
import moment from "moment"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const props = defineProps<{
  img?: string
  title?: string
  date?: string
  place?: string
  type?: string
  events?: any
  description?: string
  buttonText?: string
  buttonLink?: string
}>()

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")

const store = useHome()
const { selectedEvent } = store

const dataLayer = (data: object) => {
  const { content_title, content_date } = data
  window.dataLayer?.push({
    event: "click_event_reserve",
    content_title,
    content_date,
  })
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
      <img
        :src="`/img/common/img_gfx-right-modal${
          isSuperClub ? '-dark' : ''
        }.png`"
        class="img-fluid img-gfx"
        alt="gfx"
      />
      <div class="container h-100 py-main">
        <div class="row row-5 h-100">
          <div class="col-md-5 col-left">
            <AntiRatioImage
              v-if="img"
              :src="selectedEvent.img"
              alt="Alan Walker"
              ratio="r-1-1"
              class="img-fluid my-3 my-md-0"
            />
          </div>
          <div class="col-md-6 col-right">
            <h2 v-if="title" class="events-title mb-0">
              {{ selectedEvent.title }}
            </h2>
            <div class="date-wrapper">
              <h4 v-if="date" class="date">
                {{
                  moment(selectedEvent?.event_date).format("dddd, MMMM Do YYYY")
                }}
              </h4>
              <p v-if="place" class="place"></p>
            </div>
            <div class="body-wrapper">
              <p v-if="description" class="mb-0">
                {{ selectedEvent?.description }}
              </p>
              <div class="mb-2">
                <AntiButton variant="link-alt">Watch Teaser</AntiButton>
              </div>
              <div class="mb-2">
                <h6 class="text-muted">TERMS & CONDITIONS</h6>
                <ol class="pl-3">
                  <li>Orders must be placed in advance.</li>
                  <li>
                    Default package will be for 2 pax for IDR 1,000,000 nett.
                  </li>
                  <li>Additional package is available for IDR 750,000 nett.</li>
                  <li>
                    Pre-order at least 30 days before your visit to get 500K
                    off.
                  </li>
                  <li>
                    Floating feast will be delivered to your table at requested
                    time.
                  </li>
                </ol>
              </div>
              <div>
                <a href="/">
                  <img
                    src="/img/common/img-icon-youtube.svg"
                    class="img-fluid mr-2"
                    alt="Youtube"
                  />
                </a>
                <a href="/">
                  <img
                    src="/img/common/img-icon-spotify.svg"
                    class="img-fluid mr-2"
                    alt="Spotify"
                  />
                </a>
                <a href="/">
                  <img
                    src="/img/common/img-icon-music.svg"
                    class="img-fluid"
                    alt="Apple Music"
                  />
                </a>
              </div>
              <AntiButton
                v-if="props.type === 'single-date' && buttonText"
                variant="primary"
                class="btn-block mt-4"
                :link="buttonLink"
                @click="
                  dataLayer({
                    content_title: title,
                    content_date: date,
                  })
                "
              >
                {{ buttonText }}
              </AntiButton>
              <div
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
