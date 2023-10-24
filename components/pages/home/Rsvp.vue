<script lang="ts" setup>
import { useScrollAnim } from "@/hooks/useScrollAnim"

import { Swiper, SwiperSlide } from "swiper/vue"
import { Navigation } from "swiper/modules"

const { data, theme } = defineProps({
  data: {
    type: Object,
    required: true,
  },
  theme: {
    type: String,
    default: "",
  },
})

const switchTab = ref(0)

const selectedData = computed(() => data.rsvp[switchTab.value].list)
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
            <ul
              v-if="data?.rsvp?.length > 1"
              :class="['atlas-switch', anim(1)]"
            >
              <li
                v-for="(item, i) in data?.rsvp"
                :class="['switch-item', switchTab === i ? 'active' : '']"
                @click="switchTabClick(i)"
                :key="i"
              >
                {{ item.category }}
              </li>
            </ul>
          </div>
          <div class="overflow-hidden mb-2">
            <h2 :class="['section-title mb-0', anim(2, 'slideInUp')]">
              {{ data?.title }}
            </h2>
          </div>
          <p :class="['rsvp-text', anim(6)]">
            {{ data?.text }}
          </p>
          <div class="button-wrapper mb-4">
            <div v-if="data?.buttonLeft">
              <AntiButton
                variant="primary"
                :class="[anim(7)]"
                :link="data?.buttonLeft?.text"
                target="_blank"
              >
                {{ data?.buttonLeft?.text }}
              </AntiButton>
            </div>
            <div v-if="data?.buttonRight">
              <AntiButton
                variant="link"
                :class="[anim(8)]"
                target="_blank"
                :link="data?.buttonRight?.text"
              >
                {{ data?.buttonRight?.text }}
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
