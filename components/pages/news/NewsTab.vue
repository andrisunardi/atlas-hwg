<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const props = defineProps<{
  data: any
  active: number | string
  handleClick: Function
}>()

const [target, anim] = useScrollAnim("fadeInUp")
</script>

<template>
  <section class="pt-5" ref="target">
    <div class="container">
      <div
        class="nav-capsule-wrapper nav-scrollable-wrapper four-column-tabs-wrapper four-column-tabs"
      >
        <div class="nav-scrollable">
          <ul class="nav nav-capsule nav-theme-primary" role="tablist">
            <li
              v-for="(item, i) in data"
              class="nav-item"
              :class="anim(1 + i)"
              :key="i"
            >
              <button
                class="nav-link text-uppercase"
                :class="active === item.target ? 'active' : ''"
                @click="handleClick(item.target, item.slug)"
              >
                {{ item.name }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
