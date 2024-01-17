<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"
import { Swiper, SwiperSlide } from "swiper/vue"

const emit = defineEmits<{
  (e: "confirm"): void
}>()
</script>

<template>
  <VueFinalModal
    class="modal modal-atlas modal-reservation"
    content-class="modal-atlas-wrapper"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper h-vh-100 d-flex align-items-center">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('confirm')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="container">
        <h2 class="h1 modal-title mb-3">Choose Package</h2>
        <div class="section-package mb-4">
          <AntiImage
            src="/img/about/bg_about-experiences-view.jpg"
            class-name="img-fluid img-section"
            alt="section"
          />
          <div class="pacakge-body">
            <div class="row">
              <div class="col-lg-7">
                <h6 class="mb-0">MID SECTION</h6>
                <div class="title-wrapper mb-3">
                  <h2 class="mb-0">REGULAR B</h2>
                  <div class="table-number">MS-14</div>
                </div>
                <div class="package-detail">
                  <div class="row row-0">
                    <div class="col-md-6">
                      <div class="d-flex align-items-start">
                        <img
                          src="/img/reservation/img_reservation-money.svg"
                          class="img-fluid pr-2"
                          alt="money"
                        />
                        <div>
                          <p class="mb-0">Start from IDR4.000.000</p>
                          <p class="mb-0 font-size-12px">
                            *Minimum charge/spending
                          </p>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="d-flex align-items-start">
                        <img
                          src="/img/reservation/img_reservation-people.svg"
                          class="img-fluid pr-2"
                          alt="people"
                        />
                        <div>
                          <p class="mb-0">4 people</p>
                          <p class="mb-0 font-size-12px">
                            Up to 2 extra seat available (+IDR 250,000 each)
                          </p>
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
              <swiper-slide v-for="(item, i) in [...Array(3)]" :key="i">
                <div :class="['package-card', i === 2 ? 'disabled' : '']">
                  <div class="package-body mb-5">
                    <p class="mb-0">Silver Package</p>
                    <h4 class="text-secondary">IDR4.000.000</h4>
                    <div class="package-item">
                      <img
                        src="/img/common/img_icon-people.svg"
                        alt="people"
                        class="img-fluid"
                      />
                      <p class="mb-0">Perfect for 4 people</p>
                    </div>
                    <div class="package-item">
                      <img
                        src="/img/reservation/img_reservation-drink.svg"
                        alt="drink"
                        class="img-fluid"
                      />
                      <p class="mb-0">Welcome drink</p>
                    </div>
                    <div class="package-item">
                      <img
                        src="/img/reservation/img_reservation-bottle.svg"
                        alt="bottle"
                        class="img-fluid"
                      />
                      <p class="mb-0">2 bottles of your choice</p>
                    </div>
                  </div>
                  <AntiButton
                    variant="primary"
                    :class-name="['btn-block', i === 2 ? 'disabled' : '']"
                  >
                    Book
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
