<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
const [target, anim] = useScrollAnim()
</script>
<template>
  <section class="sc-news-detail-main py-main" ref="target">
    <div class="container">
      <AntiBreadcrumb class="pt-5 pb-3" path="/news/detail" />
    </div>
    <div class="container pt-sm-down-5 mw-lg">
      <AntiImage
        src="/img/dummy/bg_news.jpg"
        class="img-fluid news-detail-main__cover"
      />
      <h1 :class="['news-detail-main__title', anim(1)]">
        SANDIAGA UNO DECLARES ATLAS BEACH BEST AS THE LARGEST CLUB IN THE WORLD
      </h1>
      <p :class="['news-detail-main__label', anim(2)]">
        PRESS RELEASE • SAT, 6 AUG 2023
      </p>
      <div class="news-detail-main__content">
        <p :class="[anim(4)]">
          Consectetur labore reprehenderit magna sunt cupidatat ullamco ullamco
          amet eiusmod amet Lorem. Commodo deserunt veniam ipsum qui do quis
          fugiat culpa. Velit culpa commodo eu mollit aliqua incididunt tempor
          in fugiat sint ea amet pariatur. Veniam laboris mollit duis mollit
          irure esse do culpa exercitation labore in excepteur.
        </p>
        <p :class="[anim(5)]">
          Consectetur labore reprehenderit magna sunt cupidatat ullamco ullamco
          amet eiusmod amet Lorem. Commodo deserunt veniam ipsum qui do quis
          fugiat culpa. Velit culpa commodo eu mollit aliqua incididunt tempor
          in fugiat sint ea amet pariatur. Veniam laboris mollit duis mollit
          irure esse do culpa exercitation labore in excepteur.
        </p>
        <AntiImage src="/img/dummy/bg_news.jpg" class="img-fluid" />
        <p :class="[anim(6)]">
          Consectetur labore reprehenderit magna sunt cupidatat ullamco ullamco
          amet eiusmod amet Lorem. Commodo deserunt veniam ipsum qui do quis
          fugiat culpa. Velit culpa commodo eu mollit aliqua incididunt tempor
          in fugiat sint ea amet pariatur. Veniam laboris mollit duis mollit
          irure esse do culpa exercitation labore in excepteur.
        </p>
        <p :class="[anim(7)]">
          Consectetur labore reprehenderit magna sunt cupidatat ullamco ullamco
          amet eiusmod amet Lorem. Commodo deserunt veniam ipsum qui do quis
          fugiat culpa. Velit culpa commodo eu mollit aliqua incididunt tempor
          in fugiat sint ea amet pariatur. Veniam laboris mollit duis mollit
          irure esse do culpa exercitation labore in excepteur.
        </p>
      </div>
    </div>
  </section>
</template>

<style></style>
