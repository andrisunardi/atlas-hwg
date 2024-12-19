<script setup></script>

<template>
  <div class="col-md-4">
    <PagesCareerDetailComponentsCareerInfo class="mb-5 d-none d-md-block" />
    <div class="career-seperator">
      <div class="background" />
    </div>
    <div class="career-others">
      <h2 class="career-heading">Other Jobs</h2>
      <div v-for="(_, i) in [...Array(3)]" class="card-others" :key="i">
        <AntiImage src="/img/career/career-other.jpg" class-name="other-img" />
        <div class="gradient" />
        <div class="other-body">
          <h6 class="other-label">Office</h6>
          <h2 class="other-title">Web Developer</h2>
          <div>
            <AntiButton variant="link-alt" class="other-btn">
              View Detail
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
