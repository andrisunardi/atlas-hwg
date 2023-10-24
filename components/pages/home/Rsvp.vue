<script lang="ts" setup>
import { useScrollAnim } from "@/hooks/useScrollAnim"

import { Swiper, SwiperSlide } from "swiper/vue"
import { Navigation } from "swiper/modules"

const { theme } = defineProps({
  theme: {
    type: String,
    default: "",
  },
})

const switchTab = ref(0)

const data1 = ref([
  {
    title: "VVIP & VIP Sofa",
    img: "/img/home/rsvp/VIP-VVIP.jpg",
    capacity: "8 - 12 Persons",
    price: "IDR6.000.000",
  },
  {
    title: "Ground Daybed",
    img: "/img/home/rsvp/ground-daybed.jpg",
    capacity: "4 Persons",
    price: "IDR2.500.000",
  },
  {
    title: "Island daybed",
    img: "/img/home/rsvp/Island-Daybed.webp",
    capacity: "4 Persons",
    price: "IDR1.750.000",
  },
  {
    title: "Backstage Area",
    img: "/img/home/rsvp/Backstage-Area.webp",
    capacity: "20 Persons",
    price: "IDR9.000.000",
  },
  {
    title: "Lagoon Daybed",
    img: "/img/home/rsvp/lagoon-daybed.jpg",
    capacity: "4 Persons",
    price: "IDR2.000.000",
  },
  {
    title: "Sliding Pool Daybed",
    img: "/img/home/rsvp/Sliding-Pool-Daybed.webp",
    capacity: "4 Persons",
    price: "IDR2.000.000",
  },
])
const data2 = ref([
  {
    title: "VIP Sofa",
    img: "/img/home/rsvp/VIP-Sofa-min.jpeg",
    capacity: "5 - 12 Persons",
    price: "IDR7.500.000",
  },
  {
    title: "1st Floor Sofa",
    img: "/img/home/rsvp/1st-floor-sofa.jpeg",
    capacity: "4 - 8 Persons",
    price: "IDR6.000.000",
  },
  {
    title: "2nd Floor Sofa",
    img: "/img/home/rsvp/2nd-floor-sofa.jpeg",
    capacity: "8 Persons",
    price: "IDR5.000.000",
  },
])

const selectedData = computed(() =>
  switchTab.value === 0 ? data1.value : data2.value
)
const [target, anim] = useScrollAnim()

function switchTabClick(id) {
  switchTab.value = id
}
</script>

<!-- sc-super-club-rsvp -->
<template>
  <section
    :class="[
      'sc-rsvp py-main',
      theme === 'dark' ? 'sc-super-club-rsvp' : 'sc-home-rsvp',
    ]"
    ref="target"
  >
    <div class="container">
      <div class="row row-3">
        <div class="col-xl-4 col-left">
          <div class="atlas-switch-wrapper mb-4">
            <ul :class="['atlas-switch', anim(1)]">
              <li
                :class="['switch-item', switchTab === 0 ? 'active' : '']"
                @click="switchTabClick(0)"
              >
                ATLAS BEACH CLUB
              </li>
              <li
                :class="['switch-item', switchTab === 1 ? 'active' : '']"
                @click="switchTabClick(1)"
              >
                ATLAS SUPER CLUB
              </li>
            </ul>
          </div>
          <div class="overflow-hidden mb-2">
            <h2 :class="['section-title mb-0', anim(2, 'slideInUp')]">
              Daybeds, sofas, and venues.
            </h2>
          </div>
          <p :class="['rsvp-text', anim(6)]">
            Book ahead to save. Price shown is for non-event days. Payment is
            100% included as credits for your purchases while you visit.
          </p>
          <div class="button-wrapper mb-4">
            <div>
              <AntiButton
                variant="primary"
                :class="[anim(7)]"
                link="https://reservation.atlasbeachfest.com/"
                target="_blank"
              >
                Reserve
              </AntiButton>
            </div>
            <div>
              <AntiButton
                variant="link"
                :class="[anim(8)]"
                target="_blank"
                :link="
                  switchTab === 0
                    ? 'https://atlasbeachfest.com/beach-club/'
                    : 'https://atlasbeachfest.com/night-club/'
                "
              >
                View All
              </AntiButton>
            </div>
          </div>
        </div>
        <div class="col-xl-8 col-right">
          <swiper
            class="rsvp-swiper"
            :slides-per-view="1.15"
            :space-between="20"
            :navigation="true"
            :breakpoints="{
              '576': { slidesPerView: 1.85 },
              '768': { slidesPerView: 2.05 },
              '992': { slidesPerView: 3 },
            }"
            :modules="[Navigation]"
          >
            <swiper-slide v-for="(item, i) in selectedData" :key="item">
              <AntiCard
                :className="['card-rsvp', anim(1 + i)]"
                variant="boxless"
                :img="item.img"
                imgRatio="r-3-4"
                :title="item.title"
              >
                <div class="row row-0 body-wrapper">
                  <div class="col-6">
                    <span>Capacity</span>
                    <p class="mb-0">{{ item.capacity }}</p>
                  </div>
                  <div class="col-6">
                    <span>Start From</span>
                    <p class="mb-0">{{ item.price }}</p>
                  </div>
                </div>
              </AntiCard>
            </swiper-slide>
          </swiper>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
