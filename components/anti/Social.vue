<script lang="ts" setup>
type Props = {
  theme: string
}

const props = withDefaults(defineProps<Props>(), {
  theme: "primary",
})

const social = reactive([
  {
    title: "Facebook",
    src: `/img/social/img_social-facebook-${props.theme}.svg`,
    link: "https://www.facebook.com",
  },
  {
    title: "Instagram",
    src: `/img/social/img_social-instagram-${props.theme}.svg`,
    link: "https://www.instagram.com/antikode",
  },
  {
    title: "WhatsApp",
    src: `/img/social/img_social-whatsapp-${props.theme}.svg`,
    link: "https://wa.me/+62819701919",
  },
])
</script>

<template>
  <ul class="anti-social">
    <li v-for="(item, i) in social" :key="i" class="social-item">
      <NuxtLink :to="item.link" target="_blank">
        <NuxtImg
          loading="lazy"
          :src="item.src"
          :alt="item.title"
          :quality="100"
          width="32"
          height="32"
        />
      </NuxtLink>
    </li>
  </ul>
</template>
