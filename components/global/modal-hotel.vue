<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"
import { Swiper, SwiperSlide } from "swiper/vue"
import { EffectFade, Navigation, Pagination, Autoplay } from "swiper/modules"
import { formatPrice } from "~/utils/Utils"
import "swiper/css/effect-fade"
import "swiper/css/pagination"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const { selectedHotel, clickForm } = useHotel()

const switchTab = ref({
  type: "inclusions",
  list: selectedHotel.inclusions,
})

function switchTabClick(data: any) {
  switchTab.value = data
}

const modules = [EffectFade, Navigation, Pagination, Autoplay]
const router = useRouter()
const route = useRoute()

const isSuperClub = computed(() => route.path.includes("super-club"))

const dataLayer = () => {
  window.dataLayer?.push({
    event: "click_hotel_partner_booknow",
    content_title: selectedHotel.title,
    content_price: selectedHotel.price,
  })
}

const handleRouter = (url: string) => {
  dataLayer()
  clickForm()
  router.push(url)
  // emit("confirm")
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
      <div class="container h-100">
        <div class="row row-5 h-100 py-5">
          <div class="col-md-1"></div>
          <div class="col-md-10 mb-5">
            <swiper
              :spaceBetween="30"
              :effect="'fade'"
              :loop="true"
              :navigation="true"
              :autoplay="{
                delay: 3000, // 3s between transitions
                disableOnInteraction: false,
              }"
              :pagination="{
                clickable: true,
              }"
              :modules="modules"
              class="mySwiper"
            >
              <swiper-slide
                v-for="(item, index) in selectedHotel?.images"
                :key="index"
              >
                <AntiRatioImage
                  :src="item.image_url"
                  :alt="selectedHotel?.title"
                  ratio=""
                  class="img-fluid mb-4 mb-md-0"
                />
              </swiper-slide>
            </swiper>
          </div>
          <div class="col-md-1"></div>
          <div class="col-md-7 without-col-right">
            <h2 class="events-title mb-2">{{ selectedHotel.title }}</h2>
            <div
              v-if="selectedHotel?.description"
              v-html="selectedHotel?.description"
              class="mb-4"
            />
            <!-- <div class="date-wrapper">
              <h4 class="date">IDR{{ formatPrice(selectedHotel.price) }}</h4>
            </div> -->
            <div v-if="selectedHotel?.tnc">
              <h6 class="text-secondary text-uppercase mt-4">
                Terms & Conditions
              </h6>
              <ul class="list-benefit">
                <li
                  v-for="(item, i) in selectedHotel?.tnc"
                  class="benefit-item"
                  :key="i"
                >
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
          <div class="col-md-5">
            <div class="body-wrapper">
              <div class="atlas-switch-wrapper">
                <ul :class="['atlas-switch']">
                  <li
                    :class="[
                      'switch-item',
                      switchTab.type === 'inclusions' ? 'active' : '',
                    ]"
                    @click="
                      switchTabClick({
                        type: 'inclusions',
                        list: selectedHotel.inclusions,
                        description: null,
                      })
                    "
                  >
                    HOTEL INCLUSIONS
                  </li>
                  <li
                    :class="[
                      'switch-item',
                      switchTab.type === 'benefits' ? 'active' : '',
                    ]"
                    @click="
                      switchTabClick({
                        type: 'benefits',
                        list: selectedHotel.benefits,
                        description: null,
                      })
                    "
                  >
                    ATLAS BENEFITS
                  </li>
                </ul>
              </div>
              <ul class="list-benefit" v-if="!switchTab?.tnc">
                <li
                  v-for="(item, i) in switchTab.list"
                  class="benefit-item"
                  :key="i"
                >
                  {{ item }}
                </li>
              </ul>
              <div class="row row-0 header-content mb-3">
                <div v-if="selectedHotel.price" class="col-6">
                  <span>Price</span>
                  <p class="mb-0">
                    IDR{{ formatPrice(selectedHotel.price, "IDR") }}
                  </p>
                </div>
                <div v-if="selectedHotel.max_capacity" class="col-6">
                  <span>Up To</span>
                  <p class="mb-0">{{ selectedHotel.max_capacity }} Persons</p>
                </div>
              </div>
              <AntiButton
                variant="primary"
                class="btn-block mb-3"
                @click="
                  handleRouter('/beach-club/offers/hotel-partners/contact-us')
                "
              >
                Book Now
              </AntiButton>
              <p class="text-center small text-muted">
                Booking process will be handled by our customer service through
                WhatsApp
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>

<style scoped>
/* any extra styling you had in style.css */
.mySwiper {
  width: 100%;
  height: max-content;
  --swiper-navigation-top-offset: 50%;
}
</style>
