<template>
  <div>
    <section class="sc-membership-benefits">
      <div class="container">
        <AntiBreadcrumb class="pb-3" path="/membership/benefits" />
        <div class="row">
          <div class="col-md-4 mb-4">
            <p class="text-gray-400 text-uppercase mb-0">Membership</p>
            <h1 class="text-secondary text-uppercase mb-3">
              Compare <br />
              Packages
            </h1>
            <div class="d-flex">
              <div :class="['btn-list-tab mr-1 active']">Benefits</div>
              <div :class="['btn-list-tab mr-1']">Price</div>
            </div>
          </div>
          <div class="col-md-8">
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
                      Atlantis <span class="d-none d-md-block">Package</span>
                    </h6>
                  </div>
                  <div
                    class="col-3 d-flex justify-content-center align-items-center"
                  >
                    <h6 class="mb-0">
                      Poseidon <span class="d-none d-md-block">Package</span>
                    </h6>
                  </div>
                </div>
              </div>
              <div class="benefit-body">
                <CAccordion
                  always-open
                  v-for="(item, i) in listMembership"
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
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import {
  CAccordion,
  CAccordionItem,
  CAccordionBody,
  CAccordionHeader,
} from "@coreui/vue"

const listMembership = [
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
</script>
