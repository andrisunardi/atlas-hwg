<script setup lang="ts">
const listGroup = [
  "/img/about/logo_about-hw-group.png",
  "/img/about/logo_about-hw-group-1.png",
  "/img/about/logo_about-hw-group-2.png",
  "/img/about/logo_about-hw-group-3.png",
  "/img/about/logo_about-hw-group-4.png",
  "/img/about/logo_about-hw-group-5.png",
  "/img/about/logo_about-hw-group-6.png",
  "/img/about/logo_about-hw-group-7.png",
]
</script>

<template>
  <section class="sc-about-partof">
    <div class="container">
      <div class="col-left">
        <p class="mb-0 text-uppercase">Part Of</p>
        <NuxtImg
          loading="lazy"
          src="/img/about/logo_about-hwg.svg"
          class="img-fluid"
          alt="hwg"
        />
      </div>
      <div class="col-right">
        <NuxtImg
          loading="lazy"
          v-for="(item, i) in listGroup"
          :src="item"
          class="img-fluid"
          alt="HW Group"
          width="82"
          :key="i"
        />
      </div>
    </div>
  </section>
</template>

<style></style>
