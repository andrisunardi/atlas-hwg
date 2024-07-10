<script setup lang="ts">
import {
  CAccordion,
  CAccordionItem,
  CAccordionBody,
  CAccordionHeader,
} from "@coreui/vue"
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "close"): void
}>()

const benefitsList = [
  {
    title: "Beach Club",
    //prettier-ignore
    list: [
      { label: "Sign up bonus (free selected house pour spirit)", atlantis: false, poseidon: true, },
      { label: "General Admission", atlantis: true, poseidon: true, },
      { label: "% Food and beverage (Pavilion & Solitare)", atlantis: "5% OFF", poseidon: "10% OFF", },
      { label: "% On retail (HWG product only)", atlantis: "10% OFF", poseidon: "20% OFF", },
      { label: "Single bed (no minimum charge)", atlantis: true, poseidon: true, },
      { label: "Daybed anytime", atlantis: "30% OFF", poseidon: "50% OFF", },
      { label: "Sofa anytime", atlantis: false, poseidon: "25% OFF", },
      { label: "Special events member price (day pass - GA)", atlantis: true, poseidon: true, },
      { label: "High speed WiFi", atlantis: false, poseidon: "25% OFF", },
      { label: "Complimentary coffee til 2PM (all menu)", atlantis: true, poseidon: true, },
    ],
  },
  {
    title: "Night Club",
    //prettier-ignore
    list: [
      { label: "Sign up bonus (free selected house pour spirit)", atlantis: false, poseidon: true, },
      { label: "General Admission", atlantis: true, poseidon: true, },
      { label: "% Food and beverage (Pavilion & Solitare)", atlantis: "5% OFF", poseidon: "10% OFF", },
      { label: "% On retail (HWG product only)", atlantis: "10% OFF", poseidon: "20% OFF", },
      { label: "Single bed (no minimum charge)", atlantis: true, poseidon: true, },
      { label: "Daybed anytime", atlantis: "30% OFF", poseidon: "50% OFF", },
      { label: "Sofa anytime", atlantis: false, poseidon: "25% OFF", },
      { label: "Special events member price (day pass - GA)", atlantis: true, poseidon: true, },
      { label: "High speed WiFi", atlantis: false, poseidon: "25% OFF", },
      { label: "Complimentary coffee til 2PM (all menu)", atlantis: true, poseidon: true, },
    ],
  },
  {
    title: "Partners",
    //prettier-ignore
    list: [
      { label: "Sign up bonus (free selected house pour spirit)", atlantis: false, poseidon: true, },
      { label: "General Admission", atlantis: true, poseidon: true, },
      { label: "% Food and beverage (Pavilion & Solitare)", atlantis: "5% OFF", poseidon: "10% OFF", },
      { label: "% On retail (HWG product only)", atlantis: "10% OFF", poseidon: "20% OFF", },
    ],
  },
]

const priceList = [
  {
    title: "Atlantis Package",
    //prettier-ignore
    list: [
      { label: "Weekly", wni: "IDR 400.000", wna: 'IDR 500.000', business: "-" }
    ],
  },
  {
    title: "Poseidon Package",
    //prettier-ignore
    list: [
      { label: "Weekly", wni: "IDR 400.000", wna: 'IDR 500.000', business: "-" },
      { label: "Monthly", wni: "IDR 400.000", wna: 'IDR 500.000', business: "-" },
      { label: "Quarterly", wni: "IDR 400.000", wna: 'IDR 500.000', business: "-" },
      { label: "Annualy", wni: "IDR 400.000", wna: 'IDR 500.000', business: "-" },
    ],
  },
]

const activeTab = ref("benefits")
</script>

<template>
  <VueFinalModal
    class="modal modal-membership"
    content-class="modal"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper w-100">
      <div class="voucher-header mb-4">
        <div class="position-relative w-100">
          <h3 class="mb-0 text-uppercase h1 text-secondary">
            Compare Packages
          </h3>
          <p class="text-uppercase text-gray-400">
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
          <div class="d-flex">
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
          <div v-if="activeTab === 'benefits'" class="table-benefit">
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
                v-for="(item, i) in benefitsList"
                :active-item-key="i"
                :key="i"
              >
                <CAccordionItem :item-key="i">
                  <CAccordionHeader> {{ item.title }} </CAccordionHeader>
                  <CAccordionBody>
                    <div
                      v-for="(item2, j) in item.list"
                      class="row row-1"
                      :class="j % 2 === 0 ? 'bg-odd' : ''"
                      :key="j"
                    >
                      <div class="col-6">
                        <div class="col-benefit">
                          <p class="mb-0">
                            {{ item2.label }}
                          </p>
                        </div>
                      </div>
                      <div class="col-3">
                        <div
                          class="col-benefit d-flex justify-content-center align-items-center"
                        >
                          <span
                            v-if="typeof item2.atlantis === 'string'"
                            class="font-weight-bold text-secondary"
                          >
                            5% OFF
                          </span>
                          <div v-else>
                            <i
                              v-if="item2.atlantis"
                              class="air ai-check text-success"
                            />
                            <i v-else class="air ai-times text-danger" />
                          </div>
                        </div>
                      </div>
                      <div class="col-3">
                        <div
                          class="col-benefit d-flex justify-content-center align-items-center"
                        >
                          <i
                            v-if="item2.poseidon"
                            class="air ai-check text-success"
                          />
                          <i v-else class="air ai-times text-danger" />
                        </div>
                      </div>
                    </div>
                  </CAccordionBody>
                </CAccordionItem>
              </CAccordion>
              <div class="row row-1 mt-2">
                <div class="col-6"></div>
                <div class="col-3">
                  <AntiButton variant="outline-primary" class="btn-block">
                    <span class="d-md-none">Subs</span>
                    <span class="d-none d-md-block">Subscribe</span>
                  </AntiButton>
                </div>
                <div class="col-3">
                  <AntiButton variant="outline-primary" class="btn-block">
                    <span class="d-md-none">Subs</span>
                    <span class="d-none d-md-block">Subscribe</span>
                  </AntiButton>
                </div>
              </div>
            </div>
          </div>
          <div v-if="activeTab === 'price'" class="table-benefit">
            <div class="benefit-header">
              <div class="row row-1">
                <div class="col-3">
                  <h3 class="mb-0">Durations</h3>
                </div>
                <div
                  class="col-3 d-flex justify-content-center align-items-center"
                >
                  <h6 class="mb-0">
                    <span class="d-none d-md-inline">Adult </span>
                    WNI
                  </h6>
                </div>
                <div
                  class="col-3 d-flex justify-content-center align-items-center"
                >
                  <h6 class="mb-0">
                    <span class="d-none d-md-inline">Adult </span>
                    WNA
                  </h6>
                </div>
                <div
                  class="col-3 d-flex justify-content-center align-items-center"
                >
                  <h6 class="mb-0">
                    Business <span class="d-none d-md-block">Owner</span>
                  </h6>
                </div>
              </div>
            </div>
            <div class="benefit-body">
              <CAccordion
                always-open
                v-for="(item, i) in priceList"
                :active-item-key="i"
                :key="i"
              >
                <CAccordionItem :item-key="i">
                  <CAccordionHeader> {{ item.title }} </CAccordionHeader>
                  <CAccordionBody>
                    <div
                      v-for="(item2, j) in item.list"
                      class="row row-1"
                      :class="j % 2 === 0 ? 'bg-odd' : ''"
                      :key="j"
                    >
                      <div class="col-3">
                        <div class="col-benefit">
                          <p class="mb-0">
                            {{ item2.label }}
                          </p>
                        </div>
                      </div>
                      <div class="col-3">
                        <div
                          class="col-benefit d-flex justify-content-center align-items-center"
                        >
                          <span class="font-weight-bold text-secondary">
                            {{ item2.wni }}
                          </span>
                        </div>
                      </div>
                      <div class="col-3">
                        <div
                          class="col-benefit d-flex justify-content-center align-items-center"
                        >
                          <span class="font-weight-bold text-secondary">
                            {{ item2.wna }}
                          </span>
                        </div>
                      </div>
                      <div class="col-3">
                        <div
                          class="col-benefit d-flex justify-content-center align-items-center"
                        >
                          <span class="font-weight-bold text-secondary">
                            {{ item2.business }}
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
