<script setup lang="ts">
import ModalSocial from "@/components/global/modal-social.vue"
import { useScrollAnim } from "@/hooks/useScrollAnim"
import { useModal } from "vue-final-modal"

import { dataLayer } from "@/utils/Utils"

const [trigger, anim] = useScrollAnim()

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const selectedData = ref(null)

const { open, close } = useModal({
  component: ModalSocial,
  attrs: computed(() => {
    return {
      img: selectedData?.value?.img,
      title: selectedData?.value?.title,
      label: selectedData?.value?.label,
      text: selectedData?.value?.text,
      location:
        "https://360.atlasbeachfest.com/?_gl=1*eqrv1y*_ga*MTIwNjk2MzEwOC4xNjg3NTEwNjUw*_ga_1HE4F95LJY*MTY4OTIzMzI4NS44LjEuMTY4OTIzNDk0MS42MC4wLjA",
      button: {
        label: "Inquiry",
        link: "/beach-club/contact-us",
      },
      onConfirm() {
        close()
      },
    }
  }),
})

const clickCard = (data: any) => {
  selectedData.value = data
  open()
  dataLayer({
    event: "click_social_hub",
    content_title: data.title,
  })
}
</script>

<template>
  <section class="sc-about-collaborate" ref="trigger">
    <div class="container pb-3">
      <p :class="['text-muted text-uppercase ', anim(1)]">
        {{ data?.args?.label }}
      </p>
      <h2 :class="['collaborate-title mb-3', anim(2)]">
        {{ data?.args?.title }}
      </h2>
      <p :class="['text-muted mw-md-700px', anim(3)]">
        {{ data?.args?.text }}
      </p>
    </div>
    <div class="row row-0">
      <div
        v-for="(item, i) in data.args.data"
        :key="`grid-image-column__item-${i}`"
        class="col-lg-4"
      >
        <UtilsTrackVisibility
          :callback="
            () =>
              dataLayer({
                event: 'view_social_hub',
                content_title: item.title,
              })
          "
        >
          <AntiCard
            v-bind="item"
            :id="`grid-image-column__item-${i}`"
            :imgRatio="data.args.imgRatio"
            imgOverlay="20"
            title=""
            text=""
            label=""
            :variant="data.args.cardVariant"
            :class="`grid-image-column__item  ${anim(
              i + 3,
              'revealBlockInUp'
            )}`"
          >
            <h4 v-if="item.title" :class="['card-title']">
              {{ item.title }}
            </h4>
            <span v-if="item.label" :class="['card-label mb-2 text-white']">
              {{ item.label }}
            </span>
            <p v-if="item.text" :class="['card-text text-white']">
              {{ item.text }}
            </p>
            <AntiButton variant="link-alt" :onClick="() => clickCard(item)">
              View Detail
            </AntiButton>
          </AntiCard>
        </UtilsTrackVisibility>
      </div>
    </div>
  </section>
</template>

<style></style>
