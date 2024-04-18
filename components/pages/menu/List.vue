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
</script>

<template>
  <section v-if="data?.list.length > 0" class="sc-menu-list py-5" ref="target">
    <div class="container">
      <small class="text-muted text-uppercase">{{ data.subtitle }}</small>
      <h2 :class="['section-title mb-5', anim(1)]">
        <span v-html="data.title" />
      </h2>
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
    </div>
    <div class="container px-sm-down-0">
      <div class="row">
        <div
          v-for="(item, i) in data?.list"
          :class="`col-lg-${data?.list?.length >= 3 ? '4' : '6'}`"
          :key="i"
        >
          <UtilsTrackVisibility
            :callback="
              () => dataLayer({ event: 'view_menus', content_title: item.name })
            "
          >
            <AntiCard
              variant="overlay"
              :class-name="[
                'menu-card text-uppercase mb-md-4',
                anim(2 + i, 'revealBlockInUp'),
              ]"
              :img="item.image_url"
              :img-ratio="data?.list?.length >= 3 ? 'r-4-3' : 'r-16-9'"
              img-overlay="10"
              :title="item.name"
              :text="item.description"
              :link="item.link"
              @click="
                () =>
                  dataLayer({ event: 'click_menus', content_title: item.name })
              "
              target="_blank"
            />
          </UtilsTrackVisibility>
        </div>
      </div>
    </div>
  </section>
</template>
