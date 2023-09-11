<script setup lang="ts">
import { LottieAnimation } from "lottie-web-vue";
import assetsLottie from "@/assets/lottie/atlas-loader.json";
import { useGlobalStore } from "@/store/global";

const store = useGlobalStore();

const loaderState = computed(() => {
  return store.loader;
});
</script>

<template>
  <div :class="['loader', loaderState ? '' : 'hide']">
    <LottieAnimation
      :animation-data="assetsLottie"
      :auto-play="true"
      :speed="1"
      class="loader-anim"
    />
    <div class="bg-close" />
  </div>
</template>

<style></style>
