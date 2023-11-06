<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

import { useScrollAnim } from "@/hooks/useScrollAnim"

const [target, anim] = useScrollAnim()

const dataLayer = (data: object) => {
  window.dataLayer.push(data)
}
</script>

<template>
  <section :class="['sc-privateevents-events', anim(1)]" ref="target">
    <div
      :class="['cover-bg', anim(1, 'zoomInSm')]"
      :style="`background-image: url(${data.imgBg})`"
    />
    <div :class="['events-list', anim(5)]">
      <div class="container py-main">
        <div class="row">
          <div class="col-md-5">
            <div class="overflow-hidden">
              <h2 :class="['h1 events-title', anim(1)]">
                {{ data.title1 }} <br class="d-md-none" />
                {{ data.title2 }} <br class="d-md-none" />
                {{ data.title3 }}
              </h2>
            </div>
            <div class="overflow-hidden">
              <p :class="anim(2)">
                {{ data.text }}
              </p>
            </div>
            <div class="button-wrapper">
              <AntiButton
                v-for="(item, i) in data.buttons"
                :variant="item.variant"
                :class-name="anim(3 + i)"
                :link="item.url"
                :key="i"
                @click="item.dataLayer && dataLayer(item.dataLayer)"
              >
                {{ item.text }}
              </AntiButton>
            </div>
          </div>
        </div>
      </div>
      <div class="list-event">
        <div class="container list-container">
          <div class="row row-0">
            <div
              v-for="(item, i) in data.listEvents"
              class="col-12 col-md-4 list-item"
              :key="i"
            >
              <div class="container">
                <h2 class="text-uppercase mb-0">{{ item.title }}</h2>
                <p>{{ item.text }}</p>
                <label class="pricing-label">Pricing starts from</label>
                <p class="mb-0">{{ item.price }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
