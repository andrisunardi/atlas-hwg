<script lang="ts" setup>
import type { TicketContent } from "~/models/Ticket"

definePageMeta({
  layout: "reservation",
})

// ======================== SEO ===========================
const _page = usePage()
const ticketStore = useTicket()
const route = useRoute()
const pagedata = await _page.getPage(BEACH_CLUB_OUTLET_ID, "ticket-purchase")

const slug: any = route?.params?.slug

const data: TicketContent | undefined = await ticketStore.getEasterContent({
  slug,
})

useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// ======================== SEO ===========================
</script>

<template>
  <div class="overflow-hidden">
    <PagesTicketPurchaseLanding :ticketContentData="data" />
  </div>
</template>
