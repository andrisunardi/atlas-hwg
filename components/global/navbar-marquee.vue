<script setup>
const { data } = defineProps(["data"])
</script>

<template>
  <div>
    <Vue3Marquee class="marquee-text-wrap" :duration="60">
      <span>{{ data }}</span>
      <span>{{ data }}</span>
      <span>{{ data }}</span>
      <span>{{ data }}</span>
    </Vue3Marquee>
  </div>
</template>
