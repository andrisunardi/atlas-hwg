import { link } from 'fs';
<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

import { dataLayer } from "@/utils/Utils"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

defineProps<{
  img?: string
  title?: string
  price?: string
  text?: string
  label?: string
  location?: string
  button?: any
}>()

const router = useRouter()
const isSuperClub = router.currentRoute.value.path.includes("super-club")
</script>

<template>
  <VueFinalModal
    class="modal modal-atlas"
    content-class="modal-atlas-wrapper"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="close">
      <AntiButton variant="" @click="emit('confirm')">
        <i class="ail ai-times" />
      </AntiButton>
    </div>
    <div class="modal-body-wrapper">
      <NuxtImg
        loading="lazy"
        :src="`/img/common/img_gfx-right-modal${
          isSuperClub ? '-dark' : ''
        }.png`"
        class="img-fluid img-gfx"
        alt="gfx"
      />
      <div class="container h-100">
        <div class="row row-5 h-100">
          <div class="col-md-5 col-left pt-4 pt-md-0">
            <AntiRatioImage
              v-if="img"
              :src="img"
              alt="Seminyak"
              ratio="r-1-1"
              class="img-fluid mb-4 mb-md-0"
            />
          </div>
          <div class="col-md-6 col-right">
            <h2 v-if="title" class="events-title mb-0">{{ title }}</h2>
            <p v-if="label" class="text-secondary">{{ label }}</p>
            <div class="body-wrapper">
              <p v-if="text" class="mb-2">{{ text }}</p>
              <AntiButton
                v-if="location"
                :link="location"
                variant="link-alt"
                size="sm"
                class-name="mb-3"
              >
                VIEW LOCATION ON 360°
              </AntiButton>
              <AntiButton
                variant="primary"
                class="btn-block mb-3"
                :link="button.link"
                @click="
                  () =>
                    dataLayer({
                      event: 'click_inquiry_social_hub',
                      content_title: title,
                    })
                "
              >
                {{ button.label }}
              </AntiButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
