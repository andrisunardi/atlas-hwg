<script lang="ts" setup>
const social = reactive([
  {
    title: "Facebook",
    icon: "facebook",
    // src: `/img/social/img_social-facebook-${props.theme}.svg`,
    link: "https://www.facebook.com/atlasbeachfest",
  },
  {
    title: "Instagram",
    icon: "instagram",
    // src: `/img/social/img_social-instagram-${props.theme}.svg`,
    link: "https://www.instagram.com/atlasbeachfest/",
  },
  {
    title: "WhatsApp",
    icon: "whatsapp",
    // src: `/img/social/img_social-whatsapp-${props.theme}.svg`,
    link: "https://wa.me/+6281119082168",
  },
  {
    title: "Line",
    icon: "line",
    // src: `/img/social/img_social-line-${props.theme}.svg`,
    link: "https://liff.line.me/1645278921-kWRPP32q/?accountId=160qajfa",
  },
])

const dataLayer = (data: object) => {
  window.dataLayer.push({
    event: "click_social",
    platform_name: data.title,
  })
}
</script>

<template>
  <ul class="hwg-social">
    <li v-for="(item, i) in social" :key="i" class="social-item">
      <NuxtLink @click="dataLayer(item)" :to="item.link" target="_blank">
        <i :class="`aib ai-${item.icon}`" />
      </NuxtLink>
    </li>
  </ul>
</template>
