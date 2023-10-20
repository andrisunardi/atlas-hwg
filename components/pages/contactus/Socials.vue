<script setup lang="ts">
const listSocial = [
  {
    title: "Facebook",
    username: "/atlasbeachfest",
    icon: "facebook",
  },
  {
    title: "Whatsapp",
    username: "+62 8111 9088 2168",
    icon: "whatsapp",
  },
  {
    title: "Line",
    username: "@atlasbeachfest",
    icon: "line",
  },
]
</script>
<template>
  <section class="sc-contactus-socials py-5">
    <div class="container">
      <div class="row">
        <div class="col-md-3">
          <h2 class="socials-title">
            SEE YOU ON <br class="d-none d-md-block" />
            OTHER SOCIALS
          </h2>
        </div>
        <div class="col-md-9">
          <ul class="socials-list">
            <li v-for="(item, i) in listSocial" class="socials-item" :key="i">
              <div class="item-icon">
                <i :class="`aib ai-${item.icon}`" />
              </div>
              <div class="item-body">
                <h6 class="item-title mb-0">{{ item.title }}</h6>
                <p class="item-text mb-0">{{ item.username }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
