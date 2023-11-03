<script setup lang="ts">
const notify = () => {
  useNuxtApp().$toast["success"](
    "<b>MESSAGE SENT!</b>\nWe’re gonna get back to you as soon as possible."
  )
  // or
  // toast.info('toastify success', { autoClose: 5000 });
}
</script>

<template>
  <div>
    <section class="py-main">
      <div class="container">
        <h1>ini sandbox</h1>
        <AntiButton variant="primary" @click="notify">open toast</AntiButton>
      </div>
    </section>
  </div>
</template>
