<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const props = defineProps<{
  data?: any
}>()

const [target, anim] = useScrollAnim("fadeInUp")
</script>

<template>
  <ul class="reservation-plan" ref="target" :class="anim(4)">
    <li
      v-for="(item, i) in props.data"
      class="plan-item"
      :class="[item.active, item.isSectionSelected ? 'disabled' : '']"
      :key="i"
    >
      <div class="menu-asset">
        <img
          src="/img/reservation/img_reservation-menu.png"
          class="img-fluid menu-gfx"
          alt="gfx"
        />
      </div>
      <div class="col-left">
        <div class="check-wrapper">
          <i class="air ai-check" />
        </div>
        <div class="row">
          <div class="col-12 title-col">
            <h4 class="mb-0 text-uppercase">
              {{ item.title }}
            </h4>
            <span v-if="item.selected?.table?.name" class="table-id">
              {{ item.selected?.table?.name }}
            </span>
          </div>
          <div class="col-12">
            <p class="mb-0">{{ item.desc }}</p>
          </div>
        </div>
      </div>
      <div class="col-right">
        <AntiButton
          v-if="item.active === 'active table'"
          variant="outline-primary"
          class-name="btn-block"
          @click="item.func"
        >
          Choose your Spot
        </AntiButton>
        <AntiButton
          variant="outline-primary"
          class-name="btn-block mt-0"
          @click="item.func"
        >
          {{ item.active ? `Edit` : `Choose ${item.title}` }}
        </AntiButton>
      </div>
      <div class="info-section">
        <span> <i class="air ai-info-circle" /> Choose Section First </span>
      </div>
    </li>
  </ul>
</template>
