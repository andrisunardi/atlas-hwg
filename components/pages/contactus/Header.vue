<script setup lang="ts">
import { Form } from "vee-validate"
import vSelect from "vue-select"
import { VueTelInput } from "vue-tel-input"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

// const validationSchema = toTypedSchema(
//   yup.object({
//     name: yup.string().required(),
//     mobileNumber: yup.string().required(),
//     email: yup.string().email().required(),
//     message: yup.string().required(),
//   })
// )

const subjectList = ["Private Event", "Partnership", "Bulk Booking", "Others"]

// Submit handler

const formData = ref({
  name: "",
  mobileNumber: "",
  email: "",
  subject: "",
  message: "",
})

const submitForm = () => {
  useNuxtApp().$toast["success"](
    "<b>MESSAGE SENT!</b>\nWe’re gonna get back to you as soon as possible."
  )

  console.log("submit", formData.value)
  window.dataLayer.push({
    event: "contact_us_submit",
  })
}
</script>
<template>
  <section class="sc-contactus-header pb-main">
    <div class="container">
      <AntiBreadcrumb class="pb-3" path="/contact-us" />
      <div class="row">
        <div class="col-md-5">
          <h1 class="contact-title">{{ data.title }}</h1>
          <p class="mb-0">
            {{ data.text }}
          </p>
          <div class="row row-contact">
            <div
              v-for="(item, i) in data.contactList"
              class="col-md-6"
              :key="i"
            >
              <label>{{ item.label }}</label>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </div>
        <div class="offset-md-1 col-md-6">
          <form :class="['form']" @submit.prevent="submitForm">
            <div class="form-row">
              <div class="col-12">
                <input
                  v-model="formData.name"
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Name"
                />
              </div>
              <div class="col-md-6">
                <VueTelInput
                  v-model="formData.mobileNumber"
                  :inputOptions="{ placeholder: 'Mobile Number' }"
                />
              </div>
              <div class="col-md-6">
                <input
                  v-model="formData.email"
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  class="mb-1"
                />
              </div>
              <div class="col-md-12">
                <vSelect
                  v-model="formData.subject"
                  :options="subjectList"
                  id="subject"
                  name="subject"
                  placeholder="Subject"
                  :searchable="false"
                  :clearable="false"
                />
              </div>
              <div class="col-md-12">
                <textarea
                  v-model="formData.message"
                  type="textarea"
                  id="message"
                  name="message"
                  placeholder="Message (e.g. I want to know the rate for private event"
                  rows="5"
                  class="mb-1"
                />
              </div>
              <div class="col-md-12">
                <AntiButton
                  variant="primary"
                  className="float-right"
                  type="submit"
                >
                  Send Message
                </AntiButton>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<!-- <Form :validation-schema="validationSchema" @submit="onSubmit">
  <div class="form-row">
    <div class="col-12">
      <AntiVeeFormInput name="name" type="text" placeholder="Name" />
    </div>
    <div class="col-md-6">
      <AntiVeeFormInput
        name="mobileNumber"
        type="text"
        placeholder="Mobile Number"
      />
    </div>
    <div class="col-md-6">
      <AntiVeeFormInput
        name="email"
        type="email"
        placeholder="Email"
      />
    </div>
    <div class="col-12">
      <div class="field">
        <vSelect
          :options="subjectList"
          placeholder="Subject"
          :searchable="false"
          :clearable="false"
          v-model="selectedSubject"
        />
      </div>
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
</Form> -->
