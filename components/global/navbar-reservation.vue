<script setup>
import { onClickOutside } from "@vueuse/core"

const dropdownRef = ref(null)
const dropdownCurrency = ref(false)

const navList = [
  {
    title: "Main",
    link: "/",
  },
  {
    title: "FAQ",
    link: "/faq",
  },
  {
    title: "Contact Us",
    link: "/contact-us",
  },
]

const currencies = [
  {
    title: "IDR",
    flag: "/img/reservation/flags/id.svg",
  },
  {
    title: "USD",
    flag: "/img/reservation/flags/us.svg",
  },
  {
    title: "EUR",
    flag: "/img/reservation/flags/eu.svg",
  },
]

function toggleDropdownCurrency() {
  dropdownCurrency.value = !dropdownCurrency.value
}

onClickOutside(dropdownRef, () => (dropdownCurrency.value = false))
</script>

<template>
  <nav class="navbar-reservation">
    <div class="container-fluid">
      <div class="col-left">
        <img
          src="/img/navbar/img_navbar-primary.png"
          class="img-fluid navbar-img"
          alt="Navbar"
        />
      </div>
      <div class="col-right">
        <ul class="list-nav">
          <li v-for="(item, i) in navList" class="nav-item" :key="i">
            <AntiButton variant="link" class="nav-button" :link="item.link">
              {{ item.title }}
            </AntiButton>
          </li>
          <li class="nav-item d-flex align-items-center" ref="dropdownRef">
            <span class="font-weight-bold nav-button mr-2"> Currency </span>
            <button
              class="currency-wrapper"
              :class="dropdownCurrency ? '' : 'hide'"
              @click="toggleDropdownCurrency"
            >
              <div class="col-left">
                <img
                  src="/img/reservation/flags/id.svg"
                  class="img-fluid"
                  alt="IDR"
                />
              </div>
              <span>IDR</span>
              <div class="arrow-down" />
              <ul class="currency-dropdown">
                <li
                  v-for="(item, i) in currencies"
                  class="currency-item"
                  :key="i"
                >
                  <div class="col-left">
                    <img :src="item.flag" class="img-fluid" :alt="item.title" />
                  </div>
                  <span>{{ item.title }}</span>
                </li>
              </ul>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
