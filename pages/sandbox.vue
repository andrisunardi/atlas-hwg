<script setup lang="ts">
definePageMeta({
  layout: "login",
})

const sandboxCookie = useCookie("sandbox_cookie")

onMounted(() => {
  console.log(decodeURIComponent(sandboxCookie.value))
  sandboxCookie.value =
    "1014456|7krf73JRjbe4W0weMMUNwrHyOSGVjffOHGgQtAyq2a27d230"
})
</script>

<template lang="">
  <div></div>
</template>
