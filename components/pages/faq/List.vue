<script setup lang="ts">
import {
  CAccordion,
  CAccordionItem,
  CAccordionBody,
  CAccordionHeader,
} from "@coreui/vue"

const { data, title } = defineProps(["data", "title"])

// Submit handler
// function onSubmit(values: object) {
//   // Submit to API
//   console.log(values)
// }
</script>
<template>
  <section class="sc-faq-content py-main">
    <div class="container">
      <AntiBreadcrumb path="/faq" class="mb-5 px-0" />
      <div class="row row-5">
        <div class="col-lg-4">
          <h1 class="faq-title">{{ title || "FAQ" }}</h1>
          <!-- <Form class="form-newsletter mb-5" @submit="onSubmit">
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
          </Form> -->
        </div>
        <div class="col-lg-8">
          <ul class="faq-list">
            <li v-for="(item, i) in data" class="faq-item" :key="i">
              <h2 class="title">{{ item.name }}</h2>
              <CAccordion flush>
                <CAccordionItem v-for="(item2, j) in item.faqs" :key="j">
                  <CAccordionHeader>
                    <h3 class="h4">
                      {{ item2.title }}
                    </h3>
                  </CAccordionHeader>
                  <CAccordionBody>
                    <div v-html="item2.description"></div>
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
