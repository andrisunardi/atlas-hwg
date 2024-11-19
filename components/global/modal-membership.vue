<script setup lang="ts">
import {
  CAccordion,
  CAccordionItem,
  CAccordionBody,
  CAccordionHeader,
} from "@coreui/vue"
import { handleValueColor } from "@/utils/Utils"
import { VueFinalModal } from "vue-final-modal"

const { benefits, prices } = defineProps(["benefits", "prices"])

const emit = defineEmits<{
  (e: "close"): void
  (e: "subscribe"): void
}>()

const transformedPrice = prices.map((pkg: any) => {
  const pricesArray = Object.keys(pkg.prices).map((period) => {
    return {
      period: period,
      ...pkg.prices[period],
    }
  })
  return {
    ...pkg,
    prices: pricesArray,
  }
})

const hidePrice = (price: any) => {
  if (price.Local <= 0 && price.Tourist <= 0 && price.BusinessPartner <= 0)
    return "d-none"
}

const activeTab = ref("benefits")
</script>

<template>
  <VueFinalModal
    class="modal modal-membership full"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper w-100">
      <div class="voucher-header mb-4">
        <div class="position-relative w-100">
          <h3 class="mb-0 text-uppercase text-secondary membership-title">
            Compare <br class="d-md-none" />
            Packages
          </h3>
          <p class="text-uppercase text-gray-400 mb-0">
            Pick the package that suits you best!
          </p>
          <button class="btn btn-close" @click="emit('close')">
            <i class="ail ai-times" />
          </button>
        </div>
      </div>
      <hr />
      <div class="row">
        <div class="col-md-3">
          <div class="d-flex mb-4">
            <button
              :class="[
                'btn-list-tab mr-1',
                activeTab === 'benefits' ? 'active' : '',
              ]"
              @click="() => (activeTab = 'benefits')"
            >
              Benefits
            </button>
            <button
              :class="[
                'btn-list-tab mr-1',
                activeTab === 'price' ? 'active' : '',
              ]"
              @click="() => (activeTab = 'price')"
            >
              Price
            </button>
          </div>
        </div>
        <div class="col-md-9">
          <div v-if="activeTab === 'benefits'" class="table-wrapper">
            <div class="table-benefit">
              <div class="benefit-header">
                <div class="row">
                  <div class="col-6">
                    <h3 class="mb-0">Benefits</h3>
                  </div>
                  <div
                    class="col-3 d-flex justify-content-center align-items-center"
                  >
                    <h6 class="mb-0">
                      Atlantis <span class="d-none d-md-inline">Package</span>
                    </h6>
                  </div>
                  <div
                    class="col-3 d-flex justify-content-center align-items-center"
                  >
                    <h6 class="mb-0">
                      Poseidon <span class="d-none d-md-inline">Package</span>
                    </h6>
                  </div>
                </div>
              </div>
              <div class="benefit-body">
                <CAccordion
                  always-open
                  v-for="(item, i) in benefits"
                  :active-item-key="i"
                  :key="i"
                >
                  <CAccordionItem :item-key="i">
                    <CAccordionHeader> {{ item.name }} </CAccordionHeader>
                    <CAccordionBody>
                      <div
                        v-for="(item2, j) in item.benefits"
                        class="row row-1"
                        :class="j % 2 === 0 ? 'bg-odd' : ''"
                        :key="j"
                      >
                        <div class="col-6">
                          <div class="col-benefit">
                            <span class="mb-0" v-html="item2.name" />
                          </div>
                        </div>
                        <div
                          v-for="(item3, k) in item2.packages"
                          class="col-3"
                          :key="k"
                        >
                          <div
                            class="col-benefit d-flex justify-content-center align-items-center"
                          >
                            <span
                              class="font-weight-bold text-secondary"
                              :class="handleValueColor(item3.value)"
                            >
                              {{ item3.value }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CAccordionBody>
                  </CAccordionItem>
                </CAccordion>
                <div class="row row-1 mt-2">
                  <div class="col-6"></div>
                  <div class="col-3">
                    <AntiButton
                      variant="outline-primary"
                      class="btn-block px-0"
                      @click="emit('subscribe', 0)"
                    >
                      Subscribe
                    </AntiButton>
                  </div>
                  <div class="col-3">
                    <AntiButton
                      variant="outline-primary"
                      class="btn-block px-0"
                      @click="emit('subscribe', 1)"
                    >
                      Subscribe
                    </AntiButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div v-if="activeTab === 'price'" class="table-wrapper">
            <div class="table-benefit">
              <div class="benefit-header">
                <div class="row row-1">
                  <div
                    class="col-3 d-flex justify-content-center align-items-center"
                  >
                    <h6 class="mb-0 text-center">Durations</h6>
                  </div>
                  <div
                    class="col-3 d-flex justify-content-center align-items-center"
                  >
                    <h6 class="mb-0 text-center">
                      LOCAL KTP/KITAS HOLDER
                      <!-- <span class="d-md-inline d-none">Kitas</span> -->
                    </h6>
                  </div>
                  <div
                    class="col-3 d-flex justify-content-center align-items-center"
                  >
                    <h6 class="mb-0">Tourist</h6>
                  </div>
                  <div
                    class="col-3 d-flex justify-content-center align-items-center"
                  >
                    <h6 class="mb-0">
                      Business <span class="d-none d-md-inline">Partner</span>
                    </h6>
                  </div>
                </div>
              </div>
              <div class="benefit-body">
                <CAccordion
                  always-open
                  v-for="(item, i) in transformedPrice"
                  :active-item-key="i"
                  :key="i"
                >
                  <CAccordionItem :item-key="i">
                    <CAccordionHeader> {{ item.name }} </CAccordionHeader>
                    <CAccordionBody>
                      <div
                        v-for="(item2, j) in item.prices"
                        class="row row-1"
                        :class="[j % 2 === 0 ? 'bg-odd' : '', hidePrice(item2)]"
                        :key="j"
                      >
                        <div class="col-3">
                          <div class="col-benefit">
                            <p class="mb-0">
                              {{ item2.period }}
                            </p>
                          </div>
                        </div>
                        <div class="col-3">
                          <div
                            class="col-benefit d-flex justify-content-center align-items-center"
                          >
                            <span class="font-weight-bold text-secondary">
                              {{ handlePriceEmpty(item2.Local) }}
                            </span>
                          </div>
                        </div>
                        <div class="col-3">
                          <div
                            class="col-benefit d-flex justify-content-center align-items-center"
                          >
                            <span class="font-weight-bold text-secondary">
                              {{ handlePriceEmpty(item2.Tourist) }}
                            </span>
                          </div>
                        </div>
                        <div class="col-3">
                          <div
                            class="col-benefit d-flex justify-content-center align-items-center"
                          >
                            <span class="font-weight-bold text-secondary">
                              {{ handlePriceEmpty(item2.BusinessPartner) }}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CAccordionBody>
                  </CAccordionItem>
                </CAccordion>
              </div>
            </div>
          </div>
          <div class="mt-4 font-size-14px">
            <p class="mb-0">*Based on availabiliity</p>
            <p class="mb-0">*Non Event Day</p>
            <p class="mb-0">** Terms & Conditation : Reserve H-1</p>
            <p class="mb-0">
              * Only for Poseidon Package (Weekly: 1 activity, Monthly: 4
              activities, Quarterly: 8 activities, Yearly: 24 activities)
            </p>
            <p class="mb-0">TBA = To Be Announced</p>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>

<!-- 
<ol>
    <li>
      Validity Period:
      <ul>
        <li>
          This redeemable voucher for surfing lessons is valid from the
          date of purchase until the expiration date specified on the
          voucher itself.
        </li>
      </ul>
    </li>
    <li>
      Redemption:
      <ul>
        <li>
          The bearer of this voucher is entitled to redeem it for one
          surfing lesson session at the designated surf school or
          facility.
        </li>
      </ul>
    </li>
    <li>
      Booking:
      <ul>
        <li>
          Redemption of this voucher is subject to availability, and
          booking in advance is highly recommended.
        </li>
        <li>
          To book a surfing lesson session, the bearer must contact the
          surf school or facility directly, providing the voucher details
          and preferred dates.
        </li>
      </ul>
    </li>
    <li>
      Participant Requirements:
      <ul>
        <li>
          The bearer must meet any specified age, health, and skill
          requirements as determined by the surf school or facility.
        </li>
        <li>
          Participation may be subject to signing a liability waiver or
          providing other necessary documentation.
        </li>
      </ul>
    </li>
    <li>
      Cancellation and Rescheduling:
      <ul>
        <li>
          Cancellations or rescheduling of surfing lesson sessions must be
          made within the surf school or facility's specified time frame,
          as outlined in their policies.
        </li>
        <li>
          Failure to provide sufficient notice may result in the
          forfeiture of the voucher.
        </li>
      </ul>
    </li>
    <li>
      Weather Conditions:

      <ul>
        <li>
          Surfing lesson sessions are subject to suitable weather and sea
          conditions. In the event of unfavorable conditions, the surf
          school or facility may reschedule the session at their
          discretion.
        </li>
      </ul>
    </li>
    <li>
      Non-transferable:
      <ul>
        <li>
          This voucher is non-transferable and cannot be exchanged for
          cash or any other services.
        </li>
        <li>
          It can only be redeemed by the original bearer and may not be
          sold, bartered, or transferred in any form.
        </li>
      </ul>
    </li>
  </ol> -->
