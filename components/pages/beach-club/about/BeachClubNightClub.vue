<script setup lang="ts">
import data from "@/components/data/about/ExperienceOfBeachClub&NightClub.json"
</script>
<template>
  <section class="sc-about-beach-club-night-club">
    <!-- <SectionGeneral v-bind="data" /> -->
    <div class="row row-0">
      <div class="col-md-6" v-for="(item, i) in data.args.data">
        <div class="col-card" :key="i">
          <AntiRatioImage
            :src="item.img"
            class="fullscreen"
            :ratio="item.imgRatio"
          />
          <div class="card-body">
            <div class="body-width">
              <p class="card-label small mb-0">{{ item.label }}</p>
              <h2 class="card-title">{{ item.title }}</h2>
              <p class="card-text">{{ item.text }}</p>
              <AntiButton variant="link-alt"> Learn More </AntiButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
