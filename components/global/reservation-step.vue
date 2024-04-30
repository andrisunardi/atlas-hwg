<script setup lang="ts">
const { active } = defineProps({
  active: {
    type: Number,
    required: true,
  },
})

const stepList = ["Make a Booking", "Confirm Booking", "Payment"]
</script>

<template>
  <div class="reservation-step">
    <ul class="step-list">
      <li
        v-for="(item, i) in stepList"
        :class="['step-item', active >= i ? 'active' : '']"
      >
        <div class="number">{{ i + 1 }}</div>
        <p class="mb-0">{{ item }}</p>
      </li>
    </ul>
  </div>
</template>
