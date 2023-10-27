<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const [target, anim] = useScrollAnim()
</script>
<template>
  <section class="sc-about-beach-club-night-club" ref="target">
    <div class="row row-0">
      <div class="col-lg-6" v-for="(item, i) in data.args.data">
        <div class="col-card" :key="i">
          <div class="overflow-hidden">
            <AntiRatioImage
              :src="item.img"
              :class="['img-fluid', anim(1 + i, 'revealBlockInUp')]"
              ratio="r-2-3 r-md-3-2"
            />
          </div>
          <div class="card-body">
            <div class="body-width">
              <p :class="['card-label small mb-0', anim(2)]">
                {{ item.label }}
              </p>
              <h2 :class="['card-title', anim(3)]">{{ item.title }}</h2>
              <p :class="['card-text', anim(4)]">{{ item.text }}</p>
              <AntiButton variant="link-alt" :class="anim(5)">
                Learn More
              </AntiButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
