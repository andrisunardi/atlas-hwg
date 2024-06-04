<script setup lang="ts">
import { dataLayer, eventLink, outletLink } from "@/utils/Utils"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const router = useRouter()
const route = useRoute()
const isSuperClub: boolean =
  router.currentRoute.value.path.includes("super-club")

const _controller = useEvents()

const clickCard = (data: any) => {
  _controller.clickEvent(data)

  router.push(`/${outletLink(route.path)}${eventLink(data.title, data.id)}`)
  dataLayer({
    event: "click_event_detail",
    content_title: data.title,
    content_date: data.label,
  })
}
</script>

<template>
  <section class="sc-whatson-event-list">
    <SectionGeneral
      v-if="data.args.data.length > 0"
      v-bind="data"
      :onClick="clickCard"
    />
    <div
      v-if="data.args.data.length <= 0"
      class="container empty-event py-main"
    >
      <div class="empty-container">
        <h6 class="text-muted text-uppercase">
          Currently, there’s no upcoming event, but...
        </h6>
        <h2 class="text-secondary text-uppercase">
          you can still experience a Good Time at ATLAS BEACHCLUB
        </h2>
        <AntiButton
          variant="primary"
          :link="
            isSuperClub === true ? '/super-club/sofa' : '/beach-club/daybed'
          "
        >
          See Atlas Experience
        </AntiButton>
      </div>
    </div>
  </section>
</template>

<style></style>
