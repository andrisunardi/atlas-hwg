<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"
import { Swiper, SwiperSlide } from "swiper/vue"

const emit = defineEmits<{
  (e: "confirm"): void
  (e: "select"): void
}>()

const store = useReservation()

const selectPackage = (data: any) => {
  if (data.id === store.selectedPackage.id) emit("select", {})
  else emit("select", data)
}

const handleButtonLabel = (data: any) => {
  if (data.limit === 0) return "SOLD OUT"
  else if (data.id === store.selectedPackage.id) return "REMOVE"
  else return "BOOK"
}

onMounted(() => {
  store.getPackage(BEACH_CLUB_OUTLET_ID)
})
</script>

<template>
  <VueFinalModal
    class="modal modal-atlas modal-reservation"
    content-class="modal-atlas-wrapper"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper d-flex align-items-center">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('confirm')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="container">
        <h2 class="h1 modal-title">Choose Package</h2>
        <p class="mb-3">Pick the most suitable package for you</p>
        <div class="section-package mb-4">
          <AntiImage
            :src="store.selectedSection.image_url"
            class-name="img-fluid img-section"
            alt="section"
          />
          <div class="pacakge-body">
            <div class="row">
              <div class="col-lg-7">
                <h6 class="mb-0">
                  {{ store.selectedSection.table_section?.name }}
                </h6>
                <div class="title-wrapper mb-3">
                  <h2 class="mb-0 text-uppercase">
                    {{ store?.selectedSection?.name }}
                  </h2>
                  <div
                    v-if="store.selectedSection?.table?.name"
                    class="table-number"
                  >
                    {{ store.selectedSection?.table?.name }}
                  </div>
                </div>
                <div class="package-detail">
                  <div class="row row-0">
                    <div class="col-md-6">
                      <div class="d-flex align-items-start">
                        <NuxtImg
                          loading="lazy"
                          src="/img/reservation/img_reservation-money.svg"
                          class="img-fluid pr-2"
                          alt="money"
                        />
                        <div>
                          <p class="mb-0">
                            Start from
                            {{
                              currencyConverter(
                                store.selectedTime.minimum_cost,
                                store.currency
                              )
                            }}
                          </p>
                          <p class="mb-0 font-size-12px">
                            *Minimum charge/spending
                          </p>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="d-flex align-items-start">
                        <NuxtImg
                          loading="lazy"
                          src="/img/reservation/img_reservation-people.svg"
                          class="img-fluid pr-2"
                          alt="people"
                        />
                        <div>
                          <p class="mb-0">
                            {{ store.selectedSection.maximum_capacity }}
                            people
                          </p>
                          <!-- <p class="mb-0 font-size-12px">
                            Up to 2 extra seat available (+IDR 250,000 each)
                          </p> -->
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="package-wrapper">
          <h5>PICK YOUR TABLE PACKAGE</h5>
          <div class="package-list">
            <swiper
              :class="['package-swiper']"
              :slides-per-view="1.25"
              :space-between="15"
              :breakpoints="{
                '992': { slidesPerView: 2.55 },
                '1200': { slidesPerView: 3 },
              }"
            >
              <swiper-slide v-for="(item, i) in store.packages" :key="i">
                <div
                  :class="['package-card', item.limit === 0 ? 'disabled' : '']"
                >
                  <div class="package-body">
                    <div class="position-relative">
                      <p class="mb-0">{{ item.name }}</p>
                      <h4 class="text-secondary">
                        {{ currencyConverter(item.price, store.currency) }}
                      </h4>
                      <div v-if="item.is_best_deal" class="best-deal">
                        <span>BEST DEAL</span>
                      </div>
                    </div>
                    <ul class="package-inclusions">
                      <li v-for="(text, i) in item.inclusions" :key="i">
                        {{ text }}
                      </li>
                    </ul>
                    <!-- <div class="package-item">
                      <NuxtImg loading="lazy"
                        src="/img/common/img_icon-people.svg"
                        alt="people"
                        class="img-fluid"
                      />
                      <p class="mb-0">Perfect for 4 people</p>
                    </div>
                    <div class="package-item">
                      <NuxtImg loading="lazy"
                        src="/img/reservation/img_reservation-drink.svg"
                        alt="drink"
                        class="img-fluid"
                      />
                      <p class="mb-0">Welcome drink</p>
                    </div>
                    <div class="package-item">
                      <NuxtImg loading="lazy"
                        src="/img/reservation/img_reservation-bottle.svg"
                        alt="bottle"
                        class="img-fluid"
                      />
                      <p class="mb-0">2 bottles of your choice</p>
                    </div> -->
                  </div>
                  <AntiButton
                    variant="primary"
                    :class-name="[
                      'btn-block',
                      item.limit === 0 ? 'disabled' : '',
                      item.id === store.selectedPackage.id ? 'btn-danger' : '',
                    ]"
                    @click="() => selectPackage(item)"
                  >
                    {{ handleButtonLabel(item) }}
                  </AntiButton>
                </div>
              </swiper-slide>
            </swiper>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
