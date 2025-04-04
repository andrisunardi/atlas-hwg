<script setup lang="ts">
import type { TicketContent } from "~/models/Ticket"

definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const ticketStore = useTicket()

const slug: any = route?.params?.slug

const ticketData: TicketContent | undefined =
  await ticketStore.getEasterContent({ slug })

const metaTag = {
  title: ticketData?.meta.title,
  image: ticketData?.content?.img || "",
  description: ticketData?.meta.description,
}

useSeoMeta({
  title: metaTag.title,
  ogImage: metaTag.image,
  description: metaTag.description,
  twitterTitle: metaTag.title,
  twitterImage: metaTag.image,
  twitterDescription: metaTag.description,
})
</script>

<template>
  <div>
    <PagesTicketEvent v-if="ticketData" :ticketContentData="ticketData" />
  </div>
</template>
