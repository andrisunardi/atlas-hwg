<script setup>
const page = usePage()
const isSuperClub = page.isSuperClub
</script>

<template>
  <div>
    <NuxtLayout name="default">
      <AntiCover
        :img="
          isSuperClub
            ? '/img/common/banner-404.jpg'
            : '/img/home/about/Atlas-Beach-Fest.jpg'
        "
        img-height="h-vh-100 h-md-600px"
        title-line1="OOPS, LOOKS LIKE"
        title-line2="WE HIT A LITTLE BUMP!"
        content-max-width="w-md-750px"
        label=""
        text="We can’t seem to find the page you’re looking for. Let’s get you back on track!"
      >
        <AntiButton variant="primary" class-name="mt-4" link="/">
          Back to Home
        </AntiButton>
      </AntiCover>
    </NuxtLayout>
  </div>
</template>
