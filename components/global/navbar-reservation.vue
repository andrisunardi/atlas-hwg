<script setup>
import { onClickOutside } from "@vueuse/core"
import { CURRENCY_LIST } from "@/utils/Constants"

import { dataLayer } from "@/utils/Utils"

const { navList, path } = defineProps({
  navList: {
    type: Object,
    required: true,
  },
  path: {
    type: String,
    required: true,
  },
})

const _controller = useReservation()

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")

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
            <AntiButton variant="link" class="nav-button" :link="item.link">
              {{ item.title }}
            </AntiButton>
          </li>
          <li
            v-if="renderCurrency"
            class="nav-item d-flex align-items-center"
            ref="dropdownRef"
          >
            <span class="font-weight-bold nav-button mr-2"> Currency </span>
            <button
              class="currency-wrapper"
              :class="dropdownCurrency ? '' : 'hide'"
              @click="toggleDropdownCurrency"
            >
              <div class="col-left">
                <NuxtImg
                  :src="currentCurrency.flag"
                  class="img-fluid"
                  alt="IDR"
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
