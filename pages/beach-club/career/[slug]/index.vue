<script setup>
definePageMeta({
  layout: "default-alt",
})

const route = useRoute()

const slug = route?.params?.slug
throw createError({
  statusCode: 404,
  statusMessage: "Page Not Found",
})
</script>

<template>
  <div>
    <div class="sc-career-detail">
      <AntiImage src="/img/career/gfx.svg" class="career-gfx img-fluid" />
      <div class="container">
        <AntiBreadcrumb class="mb-3" :path="`/beach-club/career/${slug}`" />
        <div class="row">
          <div class="col-md-1" />
          <div class="col-md-6">
            <h1 class="career-title mb-4">SOCIAL MEDIA COORDINATOR</h1>
          </div>
        </div>
        <PagesCareerDetailComponentsCareerInfo class="mb-4 d-md-none" />
        <div class="row">
          <div class="col-md-1" />
          <PagesCareerDetailBody />
          <div class="col-md-1" />
          <PagesCareerDetailFooter />
        </div>
      </div>
    </div>
  </div>
</template>
