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

const _membership = useMembership()
const authApi = useAuth()

const accountInfo = computed(() => authApi.accountInfo)
const hasMembership = accountInfo.value.current_membership

if (!accountInfo.value.current_membership)
  await navigateTo("/account/my-reservation")

const membershipData = !hasMembership && (await _membership.getMembershipList())
const membershipBenefits =
  !hasMembership && (await _membership.getMembershipBenefits())
const membershipPrice =
  !hasMembership && (await _membership.getMembershipPrice())

const subscribedMembershipList =
  hasMembership && (await _membership.getSubscribedMembership())

const membershipName =
  accountInfo?.value?.current_membership?.membership?.package?.name

console.log("subscribedMembershipList", subscribedMembershipList)

const selectMembership = async (val) => {
  dataLayer({
    event: "extend_membership",
    content_variant: membershipName,
    button_click: "Extend Now",
  })

  await _membership.handleSelectMembership(val)
  await _membership.handleSelectDuration({})
  router.push("/account/membership/subscribe")
}

const { open, close } = useModal({
  component: ModalMembership,
  attrs: computed(() => {
    return {
      benefits: membershipBenefits,
      prices: membershipPrice,
      onClose() {
        close()
      },
      onSubscribe(e) {
        selectMembership(membershipData[e])
      },
    }
  }),
})

onMounted(() => {
  if (membershipName) {
    dataLayer({
      event: "view_membership_package",
      content_title: "My Membership",
      content_variant: membershipName,
    })
  }
})
</script>

<template>
  <div class="sc-account-membership">
    <h1 class="text-uppercase text-secondary mb-4">My Membership</h1>
    <div v-if="hasMembership" class="current-membership table-benefit">
      <!-- v-if="authApi.membershipExp <= 3" -->
      <div
        v-if="
          authApi.membershipExp <= 3 &&
          (subscribedMembershipList.is_extend ||
            subscribedMembershipList.payment_url)
        "
        class="membserhip-expired"
      >
        <div>
          <p
            class="mb-0"
            :class="authApi.membershipExp < 0 ? 'text-danger' : ''"
          >
            <i class="ail ai-info-circle" />
            {{
              authApi.membershipExp < 0
                ? "Your membership is expired"
                : "Your membership is about to expired"
            }}
          </p>
        </div>
        <div class="d-flex align-items-center">
          <div
            v-if="authApi.membershipExp >= 0"
            class="d-flex align-items-center"
          >
            <h6 class="text-danger text-uppercase mb-0">
              {{ moment(hasMembership.end).format("dddd, D MMM YYYY") }}
            </h6>
            <span class="px-2 text-gray-200"> | </span>
          </div>
          <AntiButton
            v-if="
              subscribedMembershipList.is_extend ||
              subscribedMembershipList.payment_url
            "
            variant=""
            class="p-0 text-secondary"
            @click="
              () => {
                if (subscribedMembershipList.payment_url)
                  router.push(subscribedMembershipList.payment_url)
                else
                  selectMembership(
                    subscribedMembershipList?.user_membership?.membership
                      ?.package
                  )
              }
            "
          >
            Extend Now
            <i class="air ai-angle-right ml-1"></i>
          </AntiButton>
        </div>
      </div>
      <div
        class="membership-header"
        :class="[
          hasMembership?.membership?.package?.code,
          authApi.membershipExp < 0 ? 'expired' : '',
        ]"
      >
        <div class="header-wrapper position-relative">
          <h2 class="mb-0 text-uppercase">
            {{ hasMembership.membership.package.name }}
          </h2>
          <p
            v-if="authApi.membershipExp >= 0"
            class="text-uppercase font-size-14px mb-0"
          >
            Valid Until:
            <b>
              {{ moment(hasMembership.end).format("dddd, D MMM YYYY") }}
            </b>
          </p>
          <p
            v-if="authApi.membershipExp < 0"
            class="text-uppercase font-size-14px mb-0"
          >
            Expired
          </p>
          <NuxtImg
            loading="lazy"
            src="/img/profile/gfx/gfx-membership.png"
            class="header-gfx"
            alt="gfx"
          />
        </div>
      </div>
      <div class="membership-body">
        <h4 class="text-uppercase text-secondary">Benefits</h4>
        <CAccordion
          always-open
          v-for="(
            item, i
          ) in subscribedMembershipList?.membership_benefit_categories"
          :key="i"
        >
          <CAccordionItem>
            <CAccordionHeader
              @click="
                () => {
                  dataLayer({
                    event: 'view_membership_benefits',
                    content_title: 'Benefits',
                    content_variant: membershipName,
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
                    <span class="mb-0" v-html="item2.name"> </span>
                  </div>
                </div>
                <div class="col-6">
                  <div
                    class="col-benefit d-flex justify-content-center align-items-center"
                  >
                    <span
                      class="font-weight-bold text-secondary"
                      :class="handleValueColor(item2?.packages[0]?.value)"
                    >
                      {{ item2?.packages[0]?.value }}
                    </span>
                  </div>
                </div>
              </div>
            </CAccordionBody>
          </CAccordionItem>
        </CAccordion>
      </div>
    </div>
    <div v-if="!hasMembership">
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
            @click="
              () => {
                dataLayer({
                  event: 'click_membership_benefits',
                })
                open()
              }
            "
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
            <NuxtImg
              loading="lazy"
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
                @click="
                  () => {
                    dataLayer({
                      event: 'click_package_membership_empty',
                      content_title: item?.name, // Poseidon Package
                      content_variant: 'See All Benefits', // Become A Member
                      content_section: 'My Membership',
                    })
                    open()
                  }
                "
              >
                See All Benefit
              </AntiButton>
              <AntiButton
                variant="outline-primary"
                class-name="btn-block"
                @click="
                  () => {
                    dataLayer({
                      event: 'click_package_membership_empty',
                      content_title: item?.name, // Poseidon Package
                      content_variant: 'Become A Member', // Become A Member
                      content_section: 'My Membership',
                    })
                    selectMembership(item)
                  }
                "
              >
                <!-- :link="`/account/membership/subscribe?code=${item.code}`" -->
                Become a Member
              </AntiButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
