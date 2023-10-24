<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const [target, anim] = useScrollAnim()
</script>

<template>
  <section class="sc-home-menu py-main" ref="target">
    <img
      src="/img/home/menu/img_menu-left-asset.svg"
      class="img-fluid menu-asset"
      alt="asset"
    />
    <div class="container px-sm-down-0">
      <h2 :class="['section-title text-center mb-4', anim(1)]">Menu</h2>
      <div class="row">
        <div v-for="(item, i) in [...Array(3)]" class="col-md-4" :key="i">
          <AntiCard
            variant="overlay"
            :class-name="['menu-card', anim(2 + i, 'revealBlockInUp')]"
            img="/img/home/menu/menu-1.jpg"
            img-ratio="r-4-3"
            img-overlay="10"
            title="FOOD & BEVERAGES"
            text="AMAZING CUISINE SELECTION"
          />
        </div>
      </div>
    </div>
  </section>
</template>
