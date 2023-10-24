<script setup>
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>

<template lang="">
  <section class="sc-home-access mb-1">
    <AntiCover
      variant="basic"
      :img="data.background"
      imgHeight="h-500px"
      imgOverlay="10"
      :titleLine1="data.title1"
      :titleLine2="data.title2"
      titleClassName="text-uppercase"
      text=""
      :label="data.label"
      labelClassName="cover-label"
      contentMaxWidth="w-100"
      contentPosition="bottom-left"
      reveal-effect
    >
      <div class="access-price">
        <div
          v-for="(item, i) in data?.accessPrice"
          class="col-content"
          :key="i"
        >
          <h6 class="label">{{ item.label }}</h6>
          <p class="price">{{ item.text }}</p>
        </div>
      </div>

      <p v-for="(item, i) in data?.notes" class="notes" :key="i">
        {{ item }}
      </p>
    </AntiCover>
  </section>
</template>
