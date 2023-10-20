<script setup lang="ts">
import { Form } from "vee-validate"
import {
  CAccordion,
  CAccordionItem,
  CAccordionBody,
  CAccordionHeader,
} from "@coreui/vue"

import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

const faqList = [
  {
    title: "Reservation",
    list: [
      {
        title: "How to reserve a table at Atlas?",
        description:
          "Simply click Reserve button that we have on the top right of the page or pick your preferred event or sofa/daybeds and you’ll be directed right away to book your table.",
      },
      {
        title: "How to reserve a table at Atlas?",
        description:
          "Simply click Reserve button that we have on the top right of the page or pick your preferred event or sofa/daybeds and you’ll be directed right away to book your table.",
      },
    ],
  },
  {
    title: "BEACH CLUB",
    list: [
      {
        title: "How much it costs for beach club general admission?",
        description:
          "Simply click Reserve button that we have on the top right of the page or pick your preferred event or sofa/daybeds and you’ll be directed right away to book your table.",
      },
      {
        title: "How much it costs for beach club general admission?",
        description:
          "Simply click Reserve button that we have on the top right of the page or pick your preferred event or sofa/daybeds and you’ll be directed right away to book your table.",
      },
    ],
  },
]

// Submit handler
function onSubmit(values: object) {
  // Submit to API
  console.log(values)
}

onMounted(() => {
  store.navbarAlt = true
})
onUnmounted(() => {
  store.navbarAlt = false
})
</script>
<template>
  <section class="sc-faq-content py-main">
    <div class="container">
      <AntiBreadcrumb path="/faq" class="mb-5 px-0" />
      <div class="row row-5">
        <div class="col-md-4">
          <h1 class="faq-title">FAQ</h1>
          <Form class="form-newsletter mb-5" @submit="onSubmit">
            <AntiVeeFormInput
              name="text"
              type="text"
              placeholder="Type what you're looking for here..."
            />
            <div class="btn-submit">
              <AntiButton variant="" type="submit">
                <i class="air ai-search" />
              </AntiButton>
            </div>
          </Form>
        </div>
        <div class="col-md-8">
          <ul class="faq-list">
            <li v-for="(item, i) in faqList" class="faq-item" :key="i">
              <h2 class="title">{{ item.title }}</h2>
              <CAccordion flush>
                <CAccordionItem v-for="(item2, j) in item.list" :key="j">
                  <CAccordionHeader> {{ item2.title }} </CAccordionHeader>
                  <CAccordionBody>
                    <p>
                      {{ item2.description }}
                    </p>
                  </CAccordionBody>
                </CAccordionItem>
              </CAccordion>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
