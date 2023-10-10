<script setup lang="ts">
import { Form } from "vee-validate"
import { toTypedSchema } from "@vee-validate/yup"
import * as yup from "yup"

import { useGlobalStore } from "@/store/global"

const store = useGlobalStore()

// Submit handler
function onSubmit(values: object) {
  // Submit to API
  console.log(values)
}

onMounted(() => {
  store.navbarAlt = true
})
</script>
<template>
  <section class="sc-faq-content py-main">
    <div class="container">
      <div class="row">
        <div class="col-md-4">
          <h1 class="faq-title">FAQ</h1>
          <Form class="form-newsletter" @submit="onSubmit">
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
      </div>
    </div>
  </section>
</template>
