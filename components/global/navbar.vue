<script lang="ts" setup>
import GlobalMobileMenu from "@/components/global/mobile-menu.vue"
import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

const mobileNav = ref(false)

const navState = computed(() => {
  return store.navbarScrolled // Access the global state
})

onMounted(() => {
  window.addEventListener("scroll", handleScroll)
})

function handleScroll() {
  if (window.pageYOffset > 50) {
    store.navbarScrolled = true
  } else {
    store.navbarScrolled = false
  }
}

function toggleMobileNav() {
  mobileNav.value = !mobileNav.value
}
</script>

<template>
  <nav :class="['navbar', 'fixed-top', navState ? 'is-scrolled' : '']">
    <div class="container navbar-container desktop">
      <div class="row">
        <div class="col-2 col-middle">
          <img
            v-if="navState"
            src="/img/common/img_brand-antikode-dark.png"
            class="img-fluid navbar-img"
            alt="Navbar"
          />
          <img
            v-else
            src="/img/common/img_brand-antikode-dark.png"
            class="img-fluid navbar-img"
            alt="Navbar"
          />
        </div>
        <div class="col-10 col-left col-right">
          <ul class="nav-list nav-dropdown">
            <li
              v-for="(item, i) in store.listMenu"
              :key="i"
              :class="['nav-item', `anim-${i + 1}`]"
            >
              <AntiButton
                variant="link"
                size=""
                :id="`nav-link-${item.title.toLowerCase()}`"
                class-name="nav-button"
                :link="item.link"
              >
                {{ item.title }}
              </AntiButton>
            </li>
            <li class="nav-item">
              <AntiButton
                variant=""
                size=""
                id="nav-link-button"
                class-name="btn-outline-light btn-navbar"
                link="/"
              >
                Button
              </AntiButton>
            </li>
          </ul>
          <!-- <ul class="nav-dropdown">
            <li class="nav-item">Atlas Beach Fest</li>
            <li class="nav-item">
              <AntiButton variant="outline-light" class="btn-navbar">
                Reserve
              </AntiButton>
            </li>
          </ul> -->
        </div>
      </div>
    </div>
    <div class="container navbar-container mobile">
      <div class="col-left">
        <img
          v-if="navState"
          src="/img/common/img_brand-antikode-dark.png"
          class="img-fluid navbar-img"
          alt="Navbar"
        />
        <img
          v-else
          src="/img/common/img_brand-antikode-dark.png"
          class="img-fluid navbar-img"
          alt="Navbar"
        />
      </div>
      <div class="col-right">
        <AntiButton
          variant=""
          size=""
          :id="`mobile-hamburger-button`"
          :className="['burger-menu', mobileNav ? 'open' : '']"
          :onClick="toggleMobileNav"
        >
          <div class="btn-line first" />
          <div class="btn-line second" />
          <div class="btn-line third" />
        </AntiButton>
      </div>
    </div>
    <GlobalMobileMenu :open="mobileNav" />
  </nav>
</template>

<style></style>
