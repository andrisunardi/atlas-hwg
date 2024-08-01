<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"
import { dataLayer } from "@/utils/Utils"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const [target, anim] = useScrollAnim()

const handledatalayer = (data: any) => {
  dataLayer({
    event: "view_menu",
    content_title: data.name,
  })
}

const clickCard = (data: any) => {
  dataLayer({
    event: "click_menu",
    content_title: data.name,
  })
}
</script>

<template>
  <section class="sc-home-menu py-main" ref="target">
    <NuxtImg
      src="/img/home/menu/img_menu-left-asset.svg"
      class="img-fluid menu-asset"
      alt="asset"
    />
    <div class="container px-sm-down-0">
      <h2 :class="['section-title text-center mb-3', anim(1)]">Menu</h2>
      <div v-if="data.button" class="d-flex justify-content-center mb-4">
        <AntiButton
          variant="link"
          :id="`btn-view-events`"
          size=""
          :class-name="['py-0', anim(2)]"
          :link="data.button.link"
        >
          {{ data.button.title }}
        </AntiButton>
      </div>
      <div class="row">
        <div
          v-for="(item, i) in data?.list"
          :class="`col-lg-${data?.list?.length >= 3 ? '4' : '6'}`"
          :key="i"
        >
          <UtilsTrackVisibility :callback="() => handledatalayer(item)">
            <AntiCard
              variant="overlay"
              :class-name="[
                'menu-card text-uppercase',
                anim(2 + i, 'revealBlockInUp'),
              ]"
              :img="item.image_url"
              :img-ratio="data?.list?.length >= 3 ? 'r-4-3' : 'r-16-9'"
              img-overlay="10"
              :title="item.name"
              :text="item.description"
              :link="item.link"
              target="_blank"
              @click="() => clickCard(item)"
            />
          </UtilsTrackVisibility>
        </div>
      </div>
    </div>
  </section>
</template>
