<script setup lang="ts">
import { useModal } from "vue-final-modal"
import ModalEvents from "@/components/global/modal-events.vue"

const data = {
  type: "four-column-thumbnail",
  section_component: "SectionGeneral",
  args: {
    sectionName: "sc-whatson-event-list",
    tabsVariant: "capsule",
    imgRatio: "r-1-1",
    title: "",
    text: "",
    firstCardLarge: true,
    dataTabs: [
      { name: "All", target: "all" },
      { name: "Beach Club", target: "beach-club" },
      { name: "Night Club", target: "night-club" },
    ],
    data: [
      {
        id: "all",
        list: [
          {
            label: "tab 1",
            title: "Title 1",
            img: "/img/whats-on/img_whatson-card.jpg",
          },
          { label: "tab 1", title: "Title 2" },
        ],
      },
      {
        id: "beach-club",
        list: [
          { label: "tab 2", title: "Title 1" },
          { label: "tab 2", title: "Title 2" },
          { label: "tab 2", title: "Title 3" },
        ],
      },
      {
        id: "night-club",
        list: [
          { label: "tab 3", title: "Title 1" },
          { label: "tab 3", title: "Title 2" },
          { label: "tab 3", title: "Title 3" },
          { label: "tab 3", title: "Title 4" },
          { label: "tab 1", title: "Title 5" },
          { label: "tab 1", title: "Title 6" },
          { label: "tab 1", title: "Title 7" },
        ],
      },
    ],
  },
  section_name: "event_list",
}

const { open, close } = useModal({
  component: ModalEvents,
  attrs: {
    onConfirm() {
      close()
    },
  },
  slots: {
    default: "<p>The content of the modal</p>",
  },
})

const clickCard = () => {
  open()
}
</script>
<template>
  <section class="sc-whatson-event-list py-3">
    <SectionGeneral v-bind="data" :onClick="clickCard" />
  </section>
</template>

<style></style>
