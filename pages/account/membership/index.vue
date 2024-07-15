<script setup>
import {
  CAccordion,
  CAccordionItem,
  CAccordionBody,
  CAccordionHeader,
} from "@coreui/vue"

import { useModal } from "vue-final-modal"
import ModalMembership from "@/components/global/modal-membership.vue"
import moment from "moment"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const router = useRouter()

const _page = usePage()
const _membership = useMembership()
const authApi = useAuth()

const accountInfo = computed(() => authApi.accountInfo)

const membershipData = await _page.getMembershipList()
const membershipBenefits = await _page.getMembershipBenefits()
const membershipPrice = await _page.getMembershipPrice()

const benefitsList = [
  {
    title: "Beach Club (dummy)",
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
    title: "Night Club (dummy)",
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
    title: "Partners (dummy)",
    //prettier-ignore
    list: [
      { label: "Sign up bonus (free selected house pour spirit)", atlantis: false, poseidon: true, },
      { label: "General Admission", atlantis: true, poseidon: true, },
      { label: "% Food and beverage (Pavilion & Solitare)", atlantis: "5% OFF", poseidon: "10% OFF", },
      { label: "% On retail (HWG product only)", atlantis: "10% OFF", poseidon: "20% OFF", },
    ],
  },
]

const { open, close } = useModal({
  component: ModalMembership,
  attrs: computed(() => {
    return {
      benefits: membershipBenefits,
      prices: membershipPrice,
      onClose() {
        close()
      },
    }
  }),
})

const selectMembership = async (val) => {
  await _membership.handleSelectMembership(val)
  router.push("/account/membership/subscribe")
}
</script>

<template>
  <div class="sc-account-membership">
    <h1 class="text-uppercase text-secondary mb-4">My Membership</h1>
    <div
      v-if="accountInfo.current_membership"
      class="current-membership table-benefit"
    >
      <div
        v-if="
          moment(accountInfo?.current_membership?.expired_at).diff(
            moment(),
            'days'
          ) <= 7
        "
        class="membserhip-expired"
      >
        <div>
          <p class="mb-0">
            <i class="ail ai-info-circle" />
            Your membership is about to expired
          </p>
        </div>
        <div class="d-flex align-items-center">
          <h6 class="text-danger text-uppercase mb-0">
            {{
              moment(accountInfo.current_membership.expired_at).format(
                "dddd, D MMM YYYY"
              )
            }}
          </h6>
          <span class="px-2 text-gray-200"> | </span>
          <AntiButton variant="" class="p-0 text-secondary">
            Extend Now
            <i class="air ai-angle-right ml-1"></i>
          </AntiButton>
        </div>
      </div>
      <div class="membership-header">
        <h2 class="mb-0 text-uppercase">
          {{ accountInfo.current_membership.membership.package.name }}
        </h2>
        <p class="text-uppercase font-size-14px mb-0">
          Valid Until:
          <b>{{
            moment(accountInfo.current_membership.expired_at).format(
              "dddd, D MMM YYYY"
            )
          }}</b>
        </p>
        <img
          src="/img/profile/gfx/gfx-membership.png"
          class="header-gfx"
          alt="gfx"
        />
      </div>
      <div class="membership-body">
        <h4 class="text-uppercase">Benefits</h4>
        <CAccordion always-open v-for="(item, i) in benefitsList" :key="i">
          <CAccordionItem>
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
                <div class="col-6">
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
              </div>
            </CAccordionBody>
          </CAccordionItem>
        </CAccordion>
      </div>
    </div>
    <div v-if="!accountInfo.current_membership">
      <div class="d-md-flex justify-content-between mb-4">
        <h4 class="text-uppercase mb-md-0">
          Elevate your experience by <br />
          atlas membership
        </h4>
        <p class="d-md-none text-gray-300">
          Embrace Exclusive Access with Our <br />
          Beach Club Membership!
        </p>
        <div>
          <AntiButton
            variant="outline-primary"
            class-name="btn-block"
            @click="open"
          >
            Membership Benefits
          </AntiButton>
        </div>
      </div>
      <p class="d-md-block d-none text-gray-300">
        Embrace Exclusive Access with Our <br />
        Beach Club Membership!
      </p>
      <div class="row">
        <div v-for="(item, i) in membershipData" class="col-md-6" :key="i">
          <div class="package-membership mb-md-0 mb-3" :class="item.code">
            <img
              :src="`/img/membership/bg_package-${item.code}.jpg`"
              class="img-fluid bg-membership"
              alt="background"
            />
            <div class="position-relative">
              <h2 v-html="item.name" class="title-package text-uppercase" />
              <p
                class="text-uppercase font-size-12px mb-0"
                :class="item.code === 'AP' ? 'text-primary' : 'text-secondary'"
              >
                Start From
              </p>
              <h5>IDR{{ formatPrice(item.price) }}</h5>
              <ul class="package-benefit mb-3">
                <li v-for="(item2, j) in item.benefits" :key="j">
                  {{ item2.name }}
                </li>
              </ul>
              <AntiButton
                variant="link"
                class-name="btn-block mb-3"
                @click="open"
              >
                See All Benefit
              </AntiButton>
              <AntiButton
                variant="outline-primary"
                class-name="btn-block"
                @click="selectMembership(item)"
              >
                <!-- :link="`/account/membership/subscribe?code=${item.code}`" -->
                Become a Member
              </AntiButton>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="font-size-12px mt-5">
      <span>dev notes:</span>
      <ul>
        <li>benefits masih dummy</li>
      </ul>
    </div>
  </div>
</template>
