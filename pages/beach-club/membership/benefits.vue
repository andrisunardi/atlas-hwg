<script setup lang="ts">
import {
  CAccordion,
  CAccordionItem,
  CAccordionBody,
  CAccordionHeader,
} from "@coreui/vue"
import { handleValueColor } from "@/utils/Utils"

const _membership = useMembership()

const getBenefit = await _membership.getMembershipBenefits()
const getPrice = await _membership.getMembershipPrice()

const hidePrice = (price: any) => {
  if (price.WNI <= 0 && price.WNA <= 0 && price.BusinessOwner <= 0)
    return "d-none"
}

const transformedPrice = getPrice.map((pkg: any) => {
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

const activeTab = ref("benefits")
</script>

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
              <button
                :class="[
                  'btn-list-tab mr-1',
                  activeTab === 'benefits' ? 'active' : '',
                ]"
                @click="
                  () => {
                    activeTab = 'benefits'
                    dataLayer({
                      event: 'compare_packages_button_membership',
                      content_title: 'Compare Packages',
                      button_click: 'Benefits', // Price
                    })
                  }
                "
              >
                Benefits
              </button>
              <button
                :class="[
                  'btn-list-tab mr-1',
                  activeTab === 'price' ? 'active' : '',
                ]"
                @click="
                  () => {
                    activeTab = 'price'
                    dataLayer({
                      event: 'compare_packages_button_membership',
                      content_title: 'Compare Packages',
                      button_click: 'Price', // Price
                    })
                  }
                "
              >
                Price
              </button>
            </div>
          </div>
          <div class="col-md-8">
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
                  v-for="(item, i) in getBenefit"
                  :active-item-key="i"
                  :key="i"
                >
                  <CAccordionItem :item-key="i">
                    <CAccordionHeader
                      @click="
                        () => {
                          dataLayer({
                            event: 'view_compare_packages_membership',
                            content_title: 'Compare Packages',
                            content_variant: 'Benefits', // Price
                          })
                        }
                      "
                    >
                      {{ item.name }}
                    </CAccordionHeader>
                    <CAccordionBody>
                      <div
                        v-for="(item2, j) in item.benefits"
                        class="row row-1"
                        :class="j % 2 === 0 ? 'bg-odd' : ''"
                        :key="j"
                      >
                        <div class="col-6">
                          <div class="col-benefit">
                            <p class="mb-0">
                              {{ item2.name }}
                            </p>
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
                      link="/account/membership"
                      @click="
                        () => {
                          dataLayer({
                            event: 'subscribe_package_membership',
                            button_click: 'Subscribe',
                            content_variant: 'Atlantis Package', // Poseidon Package
                          })
                        }
                      "
                    >
                      Subscribe
                    </AntiButton>
                  </div>
                  <div class="col-3">
                    <AntiButton
                      variant="outline-primary"
                      class="btn-block px-0"
                      link="/account/membership"
                      @click="
                        () => {
                          dataLayer({
                            event: 'subscribe_package_membership',
                            button_click: 'Subscribe',
                            content_variant: 'Poseidon Package', // Poseidon Package
                          })
                        }
                      "
                    >
                      Subscribe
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
                      <span class="d-md-inline d-none">Adult</span>
                      WNI
                    </h6>
                  </div>
                  <div
                    class="col-3 d-flex justify-content-center align-items-center"
                  >
                    <h6 class="mb-0">
                      <span class="d-md-inline d-none">Adult</span>
                      WNA
                    </h6>
                  </div>
                  <div
                    class="col-3 d-flex justify-content-center align-items-center"
                  >
                    <h6 class="mb-0">
                      Business <span class="d-none d-md-inline">Owner</span>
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
                    <CAccordionHeader
                      @click="
                        () => {
                          dataLayer({
                            event: 'view_compare_packages_membership',
                            content_title: 'Compare Packages',
                            content_variant: 'Price', // Price
                          })
                        }
                      "
                    >
                      {{ item.name }}
                    </CAccordionHeader>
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
                              {{ handlePriceEmpty(item2.LocalKitas) }}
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
        </div>
      </div>
    </section>
  </div>
</template>
