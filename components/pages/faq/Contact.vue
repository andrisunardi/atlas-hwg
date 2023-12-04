<script setup lang="ts">
const data = {
  section_component: "SectionCover",
  type: "fullscreen",
  args: {
    sectionName: "sc-privateevents-contact",
    variant: "middle-center",
    showArrow: false,
    data: [
      {
        imgMd: "/img/dummy/bg_private-events-contact.jpg",
        img: "/img/faq/img_faq-contact.jpg",
        imgHeight: "h-300px",
        label: "",
        variant: "basic",
        title: "STILL NEED HELP?",
        text: "Have a question, suggestion, or just want to say hi? We're all ears and ready to chat!",
        buttons: [
          {
            text: "Contact Us",
            link: {
              url: "/contact-us",
            },
            size: "lg",
            dataLayer: {
              event: "contact_us",
            },
          },
        ],
      },
    ],
  },
  section_name: "contact",
}
</script>
<template>
  <section class="sc-privateevents-contact">
    <SectionCover v-bind="data" />
  </section>
</template>

<style></style>
