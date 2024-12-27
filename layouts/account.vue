<script setup>
import { useModal } from "vue-final-modal"

import { Swiper, SwiperSlide } from "swiper/vue"
import { FreeMode } from "swiper/modules"

import GlobalNavbar from "@/components/global/navbar.vue"
import GlobalFooter from "@/components/global/footer.vue"
import GlobalLoader from "@/components/global/loader.vue"
// import initSmoothScrolling from "@/hooks/useSmoothScrolling"
import { computed, onMounted } from "vue"
import { useGlobalStore } from "@/store/global"
import ModalLogout from "@/components/global/modal-logout.vue"
import ModalProfileQrcode from "@/components/global/modal-profile-qrcode.vue"
import moment from "moment"

const authApi = useAuth()
const route = useRoute()
const store = useGlobalStore()
const waScroll = ref(false)

const accountInfo = computed(() => authApi.accountInfo)

const { open: openQr, close: closeQr } = useModal({
  component: ModalProfileQrcode,
  attrs: computed(() => {
    return {
      uniqueId: accountInfo?.value?.unique_identifier,
      title: "ACCOUNT CODE",
      description: "Show the code below to the receptionist",
      type: "account",
      onClose() {
        closeQr()
      },
    }
  }),
})

const { open: openLogout, close } = useModal({
  component: ModalLogout,
  attrs: computed(() => {
    return {
      type: "reservation",
      onClose() {
        close()
      },
    }
  }),
})

const listNav = [
  {
    id: 0,
    title: "My Reservation",
    icon: "/img/profile/nav-note.svg",
    link: "/account/my-reservation",
  },
  {
    id: 1,
    title: "My Voucher",
    icon: "/img/profile/nav-voucher.svg",
    link: "/account/my-voucher",
  },
  {
    id: 2,
    title: "Manage Profile",
    icon: "/img/profile/nav-people.svg",
    link: "/account/manage-profile",
    dataLayer: {
      event: "leftsidebar_manage_profile",
    },
  },
]

const initialSlide = computed(
  () => listNav.find((x) => route.path.includes(x.link))?.id
)

const loaderState = computed(() => {
  return store.loader
})

function handleScroll() {
  if (window.pageYOffset > 50) {
    waScroll.value = true
  } else {
    waScroll.value = false
  }
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll)

  document.querySelector("body").classList.remove("bd-dark")
  document.documentElement.style.setProperty("--primary", "#12C9D3")
  document.documentElement.style.setProperty("--secondary", "#374299")
  document.documentElement.style.setProperty("--modal-bg", "#ffffff")
  document.documentElement.style.setProperty("--cyan-light", "#F3F9FA")

  setTimeout(() => {
    store.loader = false
  }, 1500)
})

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll)
})
</script>

<template>
  <div>
    <NuxtLoadingIndicator />
    <!-- <GlobalLoader /> -->
    <div>
      <GlobalNavbar navbarAlt />
      <div v-if="accountInfo" class="container account-body">
        <div class="row row-0">
          <div class="col-lg-3 col-body body-left py-md-5">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div class="d-flex align-items-center">
                <NuxtImg
                  loading="lazy"
                  :src="accountInfo?.image_url || '/img/common/img_profile.png'"
                  class="img-fluid aspect-circle img-profile mr-3"
                  alt="profile"
                />
                <h3 class="text-uppercase text-secondary mb-0">
                  {{ accountInfo.name }}
                </h3>
              </div>
              <i
                v-if="accountInfo?.unique_identifier"
                role="button"
                @click="openQr"
                class="air ai-qrcode text-muted cursor-pointer"
              />
            </div>
            <nuxt-link
              v-if="accountInfo?.current_membership"
              href="/account/membership"
            >
              <div
                class="membership position-relative"
                :class="[
                  accountInfo?.current_membership ? '' : 'no-membership',
                  accountInfo?.current_membership?.membership?.package.code,
                  authApi.membershipExp < 0 ? 'expired' : '',
                ]"
              >
                <div class="membership-body">
                  <NuxtImg
                    loading="lazy"
                    src="/img/common/img_profile-gfx.png"
                    class="img-fluid"
                    alt="gfx"
                  />
                  <div>
                    <p class="mb-2 font-size-12px">Membership</p>
                    <h5 class="mb-2">
                      {{
                        accountInfo?.current_membership?.membership?.package
                          .name || "No Membership"
                      }}
                    </h5>
                    <p
                      v-if="
                        accountInfo?.current_membership &&
                        authApi.membershipExp >= 0
                      "
                      class="mb-0 font-size-12px"
                    >
                      Valid until:
                      <b>{{
                        moment(accountInfo?.current_membership?.end).format(
                          "dddd, D MMM YYYY"
                        )
                      }}</b>
                    </p>
                    <p
                      v-if="
                        accountInfo?.current_membership &&
                        authApi.membershipExp < 0
                      "
                      class="mb-0 font-size-12px"
                    >
                      Expired
                    </p>
                  </div>
                </div>
              </div>
            </nuxt-link>
            <ul class="profile-nav">
              <li v-for="(item, i) in listNav" :key="i">
                <nuxt-link
                  :href="item.link"
                  class="nav-item"
                  :class="[
                    item.id === initialSlide ? 'active' : '',
                    item.id === 1 && !accountInfo?.current_membership?.id
                      ? 'd-none'
                      : '',
                  ]"
                  @click="
                    () => (item.dataLayer ? dataLayer(item.dataLayer) : null)
                  "
                >
                  <NuxtImg
                    loading="lazy"
                    :src="item?.icon"
                    class="img-fluid mr-2"
                    alt="icon"
                  />
                  <h5 class="mb-0 text-uppercase">{{ item.title }}</h5>
                </nuxt-link>
              </li>
              <li class="nav-item logout">
                <button
                  class="btn d-flex p-0 text-danger"
                  @click="openLogout()"
                >
                  <NuxtImg
                    loading="lazy"
                    src="/img/profile/nav-logout.svg"
                    class="img-fluid mr-2"
                    alt="icon"
                  />
                  <h5 class="mb-0 text-uppercase">Logout</h5>
                </button>
              </li>
            </ul>
            <Swiper
              class="profile-nav-swiper mb-4"
              slides-per-view="auto"
              :space-between="0"
              :freeMode="true"
              :modules="[FreeMode]"
              :initialSlide="initialSlide"
            >
              <SwiperSlide
                :style="{ width: 'unset' }"
                v-for="(item, i) in listNav"
                :key="i"
              >
                <nuxt-link
                  :href="item.link"
                  class="nav-swiper-item"
                  :class="item.id === initialSlide ? 'active' : ''"
                >
                  <NuxtImg
                    loading="lazy"
                    :src="item.icon"
                    class="img-fluid mr-2"
                    alt="icon"
                  />
                  <h5 class="mb-0 text-uppercase">{{ item.title }}</h5>
                </nuxt-link>
              </SwiperSlide>
              <SwiperSlide :style="{ width: 'unset' }">
                <button
                  class="btn nav-swiper-item logout text-danger"
                  @click="openLogout()"
                >
                  <NuxtImg
                    loading="lazy"
                    src="/img/profile/nav-logout.svg"
                    class="img-fluid mr-2"
                    alt="icon"
                  />
                  <h5 class="mb-0 text-uppercase">Logout</h5>
                </button>
              </SwiperSlide>
            </Swiper>
          </div>
          <div class="col-lg-9 body-right">
            <slot />
          </div>
        </div>
      </div>
      <GlobalFooter />
    </div>
  </div>
</template>
