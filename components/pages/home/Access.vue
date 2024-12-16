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
      titleClassName="text-uppercase w-md-650px"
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
          <div v-if="item.label">
            <h3 class="h6 label">{{ item.label }}</h3>

            <p class="price">
              {{
                item.text > 0 ? `IDR ${formatPrice(item.text)}` : "FREE ENTRY"
              }}
            </p>
          </div>
        </div>
      </div>

      <div v-if="data.notes" class="notes text-white" v-html="data.notes"></div>
    </AntiCover>
  </section>
</template>
