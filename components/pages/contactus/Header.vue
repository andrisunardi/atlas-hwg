<script setup lang="ts">
import { Form } from "vee-validate"
import { toTypedSchema } from "@vee-validate/yup"
import * as yup from "yup"

const validationSchema = toTypedSchema(
  yup.object({
    name: yup.string().required(),
    email: yup.string().email().required(),
    message: yup.string().required(),
  })
)

// Submit handler
function onSubmit(values: object) {
  // Submit to API
  console.log(values)
}
</script>
<template>
  <section class="sc-contactus-header py-main">
    <div class="container">
      <div class="row">
        <div class="col-md-5">
          <h1 class="contact-title">SAY HELLO</h1>
          <p class="mb-0">
            We're delighted to connect with you! Whether you have questions,
            inquiries, or just want to share a sunny thought, our team is here
            to make your experience extraordinary.
          </p>
          <div class="row row-contact">
            <div class="col-md-6">
              <label>Hotline</label>
              <p>+62 361 3007 222</p>
            </div>
            <div class="col-md-6">
              <label>Email</label>
              <p>cs@atlasbeachfest.com</p>
            </div>
          </div>
        </div>
        <div class="offset-md-1 col-md-6">
          <Form :validation-schema="validationSchema" @submit="onSubmit">
            <div class="form-row">
              <div class="col-12">
                <AntiVeeFormInput name="name" type="text" placeholder="Name" />
              </div>
              <div class="col-6">
                <AntiVeeFormInput
                  name="mobileNumber"
                  type="text"
                  placeholder="Mobile Number"
                />
              </div>
              <div class="col-6">
                <AntiVeeFormInput
                  name="email"
                  type="email"
                  placeholder="Email"
                />
              </div>
              <div class="col-12">
                <AntiVeeFormSelect name="subject" id="subject" />
              </div>
              <div class="col-12">
                <AntiVeeFormInput
                  as="textarea"
                  name="message"
                  type="text"
                  placeholder="Message (e.g. I want to know the rate for private event"
                  rows="5"
                />
              </div>
              <div class="col-12">
                <AntiButton
                  variant="primary"
                  class-name="float-right"
                  type="submit"
                >
                  Send Message
                </AntiButton>
              </div>
            </div>
          </Form>
        </div>
      </div>
    </div>
  </section>
</template>
