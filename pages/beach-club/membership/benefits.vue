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
                    >
                      Subscribe
                    </AntiButton>
                  </div>
                  <div class="col-3">
                    <AntiButton
                      variant="outline-primary"
                      class="btn-block px-0"
                      link="/account/membership"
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
                              {{ handlePriceEmpty(item2.WNI) }}
                            </span>
                          </div>
                        </div>
                        <div class="col-3">
                          <div
                            class="col-benefit d-flex justify-content-center align-items-center"
                          >
                            <span class="font-weight-bold text-secondary">
                              {{ handlePriceEmpty(item2.WNA) }}
                            </span>
                          </div>
                        </div>
                        <div class="col-3">
                          <div
                            class="col-benefit d-flex justify-content-center align-items-center"
                          >
                            <span class="font-weight-bold text-secondary">
                              {{ handlePriceEmpty(item2.BusinessOwner) }}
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

<script setup lang="ts">
import {
  CAccordion,
  CAccordionItem,
  CAccordionBody,
  CAccordionHeader,
} from "@coreui/vue"

const _page = usePage()

const getBenefit = await _page.getMembershipBenefits()
const getPrice = await _page.getMembershipPrice()

console.log("getPrice", getPrice)

const handleValueColor = (val: string) => {
  if (val === "✓") return "text-success"
  else if (val === "✕") return "text-danger"
  else return ""
}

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

console.log("transformedPrice", transformedPrice)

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
