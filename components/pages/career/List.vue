<script setup></script>

<template>
  <div>
    <section class="py-4">
      <div class="container">
        <div class="row">
          <div
            v-for="(_, i) in [...Array(6)]"
            class="col-lg-4 col-md-6 mb-4"
            :key="i"
          >
            <PagesCareerComponentsCard />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
