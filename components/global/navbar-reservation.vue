<script setup>
import { onClickOutside } from "@vueuse/core"
import { CURRENCY_LIST } from "@/utils/Constants"

import { dataLayer } from "@/utils/Utils"

const { path } = defineProps({
  path: {
    type: String,
    required: true,
  },
})

const navListBeachClub = [
  { title: "Main", link: "/beach-club/" },
  { title: "FAQ", link: "/beach-club/faq" },
  { title: "Contact Us", link: "/beach-club/contact-us" },
]

const navListSuperClub = [
  { title: "Main", link: "/super-club/" },
  { title: "FAQ", link: "/super-club/faq" },
  { title: "Contact Us", link: "/super-club/contact-us" },
]

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")

const navList = isSuperClub ? navListSuperClub : navListBeachClub

const _controller = useReservation()

const currentCurrency = computed(() =>
  CURRENCY_LIST.find((x) => x.currency === _controller.currency)
)

const renderCurrency = ref(false)
const dropdownRef = ref(null)
const dropdownCurrency = ref(false)

function toggleDropdownCurrency() {
  dropdownCurrency.value = !dropdownCurrency.value
}

function handleCurrency(data) {
  _controller.setCurrency(data)

  dataLayer({
    event: "click_change_currency",
    button_click: data,
  })
}

onMounted(() => {
  renderCurrency.value = true
})

onClickOutside(dropdownRef, () => (dropdownCurrency.value = false))
</script>

<template>
  <nav class="navbar-reservation">
    <div class="container-fluid">
      <div class="col-left">
        <nuxt-link :to="path">
          <NuxtImg
            loading="lazy"
            :src="
              isSuperClub
                ? '/img/navbar/img_navbar-super.png'
                : '/img/navbar/img_navbar-primary.png'
            "
            class="img-fluid navbar-img"
            alt="Navbar"
          />
        </nuxt-link>
      </div>
      <div class="col-right">
        <ul class="list-nav">
          <li
            v-for="(item, i) in navList"
            class="nav-item d-md-block d-none"
            :key="i"
          >
            <AntiButton
              variant="link"
              class="nav-button"
              :class="isSuperClub ? '' : 'text-primary'"
              :link="item.link"
            >
              {{ item.title }}
            </AntiButton>
          </li>
          <li
            v-if="renderCurrency"
            class="nav-item d-flex align-items-center"
            ref="dropdownRef"
          >
            <span
              class="font-weight-bold nav-button mr-2"
              :class="isSuperClub ? '' : 'text-primary'"
            >
              Currency
            </span>
            <button
              class="currency-wrapper"
              :class="dropdownCurrency ? '' : 'hide'"
              @click="toggleDropdownCurrency"
            >
              <div class="col-left">
                <NuxtImg
                  loading="lazy"
                  :src="currentCurrency.flag"
                  class="img-fluid"
                  :alt="currentCurrency.currency"
                />
              </div>
              <span>{{ currentCurrency.currency }}</span>
              <div class="arrow-down" />
              <ul class="currency-dropdown">
                <li
                  v-for="(item, i) in CURRENCY_LIST"
                  class="currency-item"
                  @click="handleCurrency(item.currency)"
                  :key="i"
                >
                  <div class="col-left">
                    <NuxtImg
                      loading="lazy"
                      :src="item.flag"
                      class="img-fluid"
                      :alt="item.title"
                    />
                  </div>
                  <span>{{ item.currency }}</span>
                </li>
              </ul>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
