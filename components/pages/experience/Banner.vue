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
  <section class="sc-hotelpartners-banner pt-5" ref="target">
    <div class="container">
      <AntiBreadcrumb class="mb-5" :class="anim(1)" :path="data.breadcrumb" />
      <div class="row">
        <div class="col-md-7">
          <p class="text-muted mb-0" :class="anim(2)">{{ data.label }}</p>
          <div class="mb-2 d-md-block d-none">
            <div class="overflow-hidden">
              <h1 class="mb-0" :class="anim(3, 'slideInUp')">
                {{ data.titleLine1 }}
              </h1>
            </div>
            <div class="overflow-hidden">
              <h1 class="mb-0" :class="anim(4, 'slideInUp')">
                {{ data.titleLine2 }}
              </h1>
            </div>
          </div>

          <p :class="anim(5)">
            {{ data.text }}
          </p>
        </div>
      </div>
    </div>
    <!-- <SectionCover v-bind="data" /> -->
  </section>
</template>

<style></style>
