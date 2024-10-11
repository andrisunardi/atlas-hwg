<script setup lang="ts">
import { MembershipSelectType } from "@/utils/types/Membership"
import { VueFinalModal } from "vue-final-modal"

const { data } = defineProps(["data"])

const emit = defineEmits<{
  (e: "close"): void
}>()

const _membership = useMembership()
const tempSelected = computed(() => _membership.tempSelectMembership)

const unselectedMembership = data.find(
  (x: MembershipSelectType) => x.code !== tempSelected.value.code
)

const handleSelect = async () => {
  dataLayer({
    event: "click_change_package",
    content_variant: unselectedMembership?.name,
  })
  await _membership.handleSelectMembership(unselectedMembership)
  await _membership.handleSelectDuration({})
  emit("close")
}

onMounted(() => {
  dataLayer({
    event: "view_change_package",
    content_variant: unselectedMembership?.name,
  })
})
</script>

<template>
  <VueFinalModal
    class="modal-membership-change"
    content-class="modal center"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper w-100 modal-md">
      <button class="btn btn-close" @click="emit('close')">
        <i class="ail ai-times" />
      </button>
      <h2 class="font-weight-bold text-secondary text-uppercase">
        Change Package
      </h2>
      <div class="subscribe-package mb-3" :class="unselectedMembership?.code">
        <div class="menu-asset">
          <NuxtImg
            loading="lazy"
            :src="`/img/membership/gfx-${unselectedMembership?.code}.svg`"
            class="img-fluid menu-gfx"
            alt="gfx"
          />
        </div>
        <div class="left d-flex align-items-center">
          <h2 class="text-uppercase mb-0">{{ unselectedMembership?.name }}</h2>
        </div>
        <div class="right">
          <AntiButton variant="outline-primary" @click="handleSelect">
            Change
          </AntiButton>
        </div>
      </div>
      <AntiButton
        variant="outline-primary"
        class-name="btn-block"
        @click="emit('close', 'selected')"
      >
        Keep My Package
      </AntiButton>
    </div>
  </VueFinalModal>
</template>
