<script setup lang="ts">
import { useGlobalStore } from "@/store/global";

const props = defineProps<{
  open: boolean
}>()

const store = useGlobalStore()
</script>

<template>
  <div :class="['mobile-menu py-main', props.open ? 'show' : 'hide']">
    <div class="container">
      <ul class="nav-list">
        <li
          v-for="(item, i) in store.listMenu"
          :key="i"
          :class="['nav-item', `anim-${i + 1}`]"
        >
          <nuxt-link :to="item.link">
            {{ item.title }}
          </nuxt-link>
        </li>
      </ul>
    </div>
    <div class="bottom-menu py-main">
      <div class="container d-block">
        <AntiButton
          id="nav-link-button"
          variant=""
          class="btn-outline-white menu-button anim-6"
          link="/"
        >
          RESERVE
        </AntiButton>
        <Social theme="white" class="social-list anim-7" />
      </div>
    </div>
  </div>
</template>

<style></style>
