<script lang="ts" setup>
import { Swiper, SwiperSlide } from "swiper/vue"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { dataLayer, eventLink, outletLink } from "@/utils/Utils"

const { btnText, data } = defineProps(["btnText", "data"])

const [target, anim] = useScrollAnim()

// Composable
const router = useRouter()
const route = useRoute()
const _controller = useEvents()

const cardClick = (data: any) => {
  _controller.clickEvent(data)
  router.push(`/${outletLink(route.path)}/events/${data.slug}`)
  dataLayer({
    event: "click_upcoming_event",
    content_title: data.title,
    content_date: data.label,
    content_section: "Go Page",
  })
}

const handleDatalayer = (data: any) => {
  dataLayer({
    event: "view_upcoming_event",
    content_title: data.title,
    content_date: data.label,
    content_section: "Go Page",
  })
}
</script>

<template>
  <section id="event" class="desty-events py-main" ref="target">
    <div class="container">
      <div class="d-flex justify-content-between mb-4">
        <div class="overflow-hidden">
          <h2 :class="['section-title', anim(1, 'slideInUp')]">
            Upcoming Events
          </h2>
        </div>
        <div>
          <div class="overflow-hidden">
            <AntiButton
              variant="link"
              :class="anim(2, 'slideInUp')"
              @click="
                () =>
                  dataLayer({
                    event: 'click_view_all',
                    content_title: 'view all',
                    content_section: 'Go Page',
                  })
              "
              :link="`/${outletLink(route.path)}/events`"
            >
              View All
            </AntiButton>
          </div>
        </div>
      </div>
      <swiper
        class="events-swiper mb-2"
        :slides-per-view="1.4"
        :space-between="20"
      >
        <swiper-slide v-for="(item, i) in data" :key="i">
          <UtilsTrackVisibility :callback="() => handleDatalayer(item)">
            <AntiCard
              variant="boxless"
              :class-name="[
                'card-events cursor-pointer hover-anim',
                anim(4, 'revealBlockInUp'),
              ]"
              :img="item.img"
              card-body-class-name="py-2"
              :title="item.title"
              title-class-name="text-uppercase text-secondary"
              :label="item.label"
              label-class-name="text-uppercase font-size-14px"
              img-ratio="r-1-1"
              @click="cardClick(item)"
            >
              <ul :class="['label-list', item.theme]">
                <li
                  v-for="(item2, j) in item.label"
                  :key="j"
                  :class="['label-item', anim(20 + j * 2)]"
                  :style="{ display: 'none' }"
                >
                  {{ item2 }}
                </li>
              </ul>
            </AntiCard>
          </UtilsTrackVisibility>
        </swiper-slide>
      </swiper>
      <div>
        <AntiButton
          variant="primary"
          class-name="btn-block font-size-16px mb-3"
          :class="anim(5)"
          :link="`/${outletLink(route.path)}/reservation`"
          @click="
            () =>
              dataLayer({
                event: `click_${btnText.toLowerCase().replaceAll(' ', '_')}`,
                content_title: btnText,
                content_section: 'Go Page',
              })
          "
        >
          {{ btnText }}
        </AntiButton>
        <AntiButton
          variant="outline-primary"
          class-name="btn-block font-size-16px"
          :class="anim(6)"
          target="_blank"
          link="https://www.google.com/maps/place/Atlas+Beach+Club/@-8.665447,115.138454,16z/data=!4m6!3m5!1s0x2dd2477f04748e85:0x65b83481caecd509!8m2!3d-8.665447!4d115.1384535!16s%2Fg%2F11jt8sv2fq?hl=en&entry=ttu&g_ep=EgoyMDI0MTIxMS4wIKXMDSoASAFQAw%3D%3D"
          @click="
            () =>
              dataLayer({
                event: 'click_our_location',
                content_title: 'our location',
                content_section: 'Go Page',
              })
          "
        >
          Our Location
        </AntiButton>
      </div>
    </div>
  </section>
</template>

<style>
.label-beachclub {
  background-color: white;
  color: #12c9d3;
}
</style>
