<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import data from "../../data/about/Collaborate.json"

const [trigger, anim] = useScrollAnim()

console.log("data.args.data", data.args.data)
</script>
<template>
  <section class="sc-about-collaborate py-main" ref="trigger">
    <div class="container pb-3">
      <p class="text-muted text-uppercase mb-0">Collaborative</p>
      <h2 class="collaborate-title">Be a Part of The Party</h2>
    </div>
    <div class="row row-0">
      <div
        v-for="(item, i) in data.args.data"
        :key="`grid-image-column__item-${i}`"
        class="col-md-4"
      >
        <AntiCard
          v-bind="item"
          :id="`grid-image-column__item-${i}`"
          :imgRatio="data.args.imgRatio"
          :title="item.title"
          :text="item.text"
          :variant="data.args.cardVariant"
          :class="`grid-image-column__item  ${anim(i + 3, 'revealBlockInUp')}`"
        />
      </div>
    </div>
  </section>
</template>

<style></style>
