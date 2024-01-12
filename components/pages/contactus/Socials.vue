<script setup lang="ts">
const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
</script>
<template>
  <section class="sc-contactus-socials py-5">
    <div class="container">
      <div class="row">
        <div class="col-lg-3">
          <h2 class="socials-title">
            SEE YOU ON <br class="d-none d-lg-block" />
            OTHER SOCIALS
          </h2>
        </div>
        <div class="col-lg-9">
          <ul class="socials-list">
            <li v-for="(item, i) in data.list" class="socials-item" :key="i">
              <div class="item-icon">
                <i :class="`aib ai-${item.icon}`" />
              </div>
              <div class="item-body">
                <h6 class="item-title mb-0">{{ item.title }}</h6>
                <AntiButton
                  variant="link"
                  class-name="item-text mb-0"
                  target="_blank"
                  link="https://instagram.com/atlasbeachfest"
                >
                  {{ item.username }}
                </AntiButton>
                <!-- <p class="item-text mb-0">{{ item.username }}</p> -->
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
