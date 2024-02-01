<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

import { useWindowSize } from "@vueuse/core"

import { useScrollAnim } from "@/hooks/useScrollAnim"
import { dataLayer } from "@/utils/Utils"

const { width } = useWindowSize()
const [target, anim] = useScrollAnim()

const imgBg = ref(null)

onMounted(() => {
  if (width) imgBg.value = width.value >= 768 ? data.imgBg : data.imgBgMobile
})
</script>

<template>
  <section :class="['sc-privateevents-events', anim(1)]" ref="target">
    <div
      :class="['cover-bg', anim(1, 'zoomInSm')]"
      :style="`background-image: url(${imgBg})`"
    />
    <div class="container container-breadcrumb">
      <AntiBreadcrumb className="cover" :path="data.breadcrumb" />
    </div>
    <div :class="['event-wrapper', anim(5)]">
      <div class="container container-body pt-main pb-5">
        <div class="row">
          <div class="col-lg-5">
            <div class="overflow-hidden">
              <h2 :class="['h1 events-title', anim(1)]">
                {{ data.title1 }} <br class="d-lg-none" />
                {{ data.title2 }} <br class="d-lg-none" />
                {{ data.title3 }}
              </h2>
            </div>
            <div class="overflow-hidden">
              <p :class="anim(2)">
                {{ data.text }}
              </p>
            </div>
          </div>
        </div>
        <div class="row event-list">
          <div v-for="(item, i) in data.eventList" class="col-lg-4" :key="i">
            <div class="event-item">
              <h2>{{ item.title }}</h2>
              <p class="mb-4">{{ item.text }}</p>
              <!-- <small class="text-uppercase font-weight-bold">
                PRICING StartS from
              </small>
              <p class="mb-5 mb-lg-0">{{ item.price }}</p> -->
              <div @click="() => dataLayer(item.button.dataLayer)">
                <AntiButton
                  variant="link-alt"
                  class-name="cta-contact"
                  :link="item.button.link"
                >
                  {{ item.button.text }}
                </AntiButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
