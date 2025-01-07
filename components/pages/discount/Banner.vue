<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import { defineProps } from "vue"

const [target, anim] = useScrollAnim()

const props = defineProps<{
  imagePath: string
  description: string
}>()
</script>
<template>
  <section class="sc-discount-banner" ref="target">
    <img :src="props.imagePath" class="background" alt="discount-banner" />

    <div class="container">
      <div class="discount-banner-content">
        <div class="overflow-hidden">
          <h1 :class="`${anim(2, 'slideInUp')}`">
            CLAIM YOUR
            <span>50% OFF</span>
          </h1>
        </div>
        <div class="overflow-hidden">
          <p :class="`${anim(3, 'slideInUp')}`">
            {{ props.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
