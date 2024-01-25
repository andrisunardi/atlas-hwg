<script lang="ts" setup>
import { dataLayer, formatPrice } from "~/utils/Utils"
import { useScrollAnim } from "@/hooks/useScrollAnim"

import { Swiper, SwiperSlide } from "swiper/vue"
import { Navigation } from "swiper/modules"

import ModalExperience from "@/components/global/modal-experience.vue"
import { useModal } from "vue-final-modal"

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

const selectedData = computed(() => data.rsvp[switchTab.value])
const [target, anim] = useScrollAnim()

function switchTabClick(id) {
  switchTab.value = id
}

const selectedModal = ref(null)

const { open, close } = useModal({
  component: ModalExperience,
  attrs: computed(() => {
    return {
      img: selectedModal?.value?.img,
      title: selectedModal?.value?.title,
      price: selectedModal?.value?.price,
      description: selectedModal?.value?.description,
      numberPeople: selectedModal?.value?.numberPeople,
      inclusions: selectedModal?.value?.inclusions,
      onConfirm() {
        close()
      },
    }
  }),
})

const clickCard = (data: any) => {
  const dataModal = {
    img: data.img,
    title: data.title,
    price: data.price,
    description: data.description,
    numberPeople: data.numberPeople,
    inclusions: data.inclusions,
  }
  selectedModal.value = dataModal
  open()

  dataLayer({
    event: "click_venue",
    content_title: data.title,
    content_price: data.price,
  })
}

const handledatalayer = (data: any) => {
  dataLayer({
    event: "view_venue",
    content_title: data.title,
    content_price: data.price,
  })
}
</script>

<template>
  <section
    :class="[
      'sc-rsvp py-main',
      theme === 'dark' ? 'sc-super-club-rsvp' : 'sc-home-rsvp',
    ]"
    ref="target"
  >
    <div class="container">
      <!-- <div class="atlas-switch-wrapper mb-4">
        <ul v-if="data?.rsvp?.length > 1" :class="['atlas-switch', anim(1)]">
          <li
            v-for="(item, i) in data?.rsvp"
            :class="['switch-item', switchTab === i ? 'active' : '']"
            @click="switchTabClick(i)"
            :key="i"
          >
            {{ item.category }}
          </li>
        </ul>
      </div> -->
      <div class="d-md-flex justify-content-between align-items-end mb-4">
        <div class="overflow-hidden">
          <h2 :class="['section-title mb-0', anim(2, 'slideInUp')]">
            {{ data?.title }}
          </h2>
        </div>
        <AntiButton variant="link-secondary" :link="data.button.url">
          {{ data.button.text }}
        </AntiButton>
      </div>
      <swiper
        class="rsvp-swiper"
        :slides-per-view="1.15"
        :space-between="20"
        :navigation="true"
        :breakpoints="{
          '576': { slidesPerView: 1.85 },
          '768': { slidesPerView: 2.05 },
          '992': { slidesPerView: 2.25 },
        }"
        :modules="[Navigation]"
      >
        <swiper-slide v-for="(item, i) in data.list" :key="item">
          <UtilsTrackVisibility
            :callback="() => handledatalayer(item)"
            :class="anim(1 + i)"
            key="i"
          >
            <AntiCard
              :className="['card-rsvp hover-anim cursor-pointer']"
              variant="boxless"
              :img="item.img"
              imgRatio="r-4-3"
              :title="item.title"
              @click="clickCard(item)"
            >
              <div class="row row-0 body-wrapper">
                <div class="col-6">
                  <span>Capacity</span>
                  <p class="mb-0">UP TO {{ item.numberPeople }} Persons</p>
                </div>
                <div class="col-6">
                  <span>Start From</span>
                  <p class="mb-0">IDR{{ formatPrice(item.price) }}</p>
                </div>
              </div>
            </AntiCard>
          </UtilsTrackVisibility>
        </swiper-slide>
      </swiper>
    </div>
  </section>
</template>

<style></style>
