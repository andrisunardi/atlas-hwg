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
              <div class="overflow-hidden">
                <p :class="['card-label small mb-0', anim(2)]">
                  {{ item.label }}
                </p>
              </div>
              <div class="overflow-hidden">
                <h2 :class="['card-title', anim(3, 'slideInUp')]">
                  {{ item.title }}
                </h2>
              </div>
              <div class="overflow-hidden">
                <p :class="['card-text', anim(4, 'slideInUp')]">
                  {{ item.text }}
                </p>
              </div>
              <div class="overflow-hidden mt-4">
                <AntiButton
                  variant="link-alt"
                  :link="item.link"
                  :class="anim(5, 'slideInUp')"
                >
                  Learn More
                </AntiButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
