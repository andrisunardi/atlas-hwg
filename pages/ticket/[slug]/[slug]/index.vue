<script setup lang="ts">
import { ticketContentDetail } from "~/data/beach-club/ticket"
import type { TicketContentDetail } from "~/models/Ticket"

definePageMeta({
  layout: "default-alt",
})

const route = useRoute()
const ticketStore = useTicket()

const slug: any = route?.params?.slug

const data: TicketContentDetail | undefined =
  await ticketStore.getEasterContentDetail({ slug })

const metaTag = {
  title: data?.meta?.title,
  image: data?.content?.img || "",
  description: data?.meta?.description,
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
    <PagesTicketDetail v-if="data" :ticketDetailData="data" />
  </div>
</template>
