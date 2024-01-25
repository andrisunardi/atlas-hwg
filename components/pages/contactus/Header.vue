<script setup lang="ts">
import vSelect from "vue-select"
import { VueTelInput } from "vue-tel-input"

import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"
import { dataLayer } from "@/utils/Utils"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const subjectList = ["Private Event", "Partnership", "Bulk Booking", "Others"]

// Submit handler

const formData = reactive({
  name: "",
  mobileNumber: "",
  email: "",
  subject: "",
  message: "",
})

const rules = {
  name: { required },
  mobileNumber: { required },
  email: { required, email },
  subject: { required },
  message: { required },
}

const v$ = useVuelidate(rules, formData)

const submitForm = () => {
  v$.value.$touch() // Trigger validation

  if (v$.value.$pending || v$.value.$error) {
    // If there are pending validations or errors, don't submit the form
    return
  }

  // Your form submission logic here
  useNuxtApp().$toast["success"](
    "<b>MESSAGE SENT!</b>\nWe’re gonna get back to you as soon as possible."
  )
  console.log("Form is valid. Submitting...", formData)
  dataLayer({
    event: "contact_us_submit",
  })
}
</script>
<template>
  <section class="sc-contactus-header pb-main">
    <div class="container">
      <AntiBreadcrumb class="pb-3" path="/contact-us" />
      <div class="row">
        <div class="col-lg-5">
          <h1 class="contact-title">{{ data.title }}</h1>
          <p class="mb-0">
            {{ data.text }}
          </p>
          <div class="row row-contact">
            <div
              v-for="(item, i) in data.contactList"
              class="col-lg-6"
              :key="i"
            >
              <label>{{ item.label }}</label>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </div>
        <div class="offset-lg-1 col-lg-6">
          <form :class="['form']" @submit.prevent="submitForm">
            <div class="form-row">
              <div class="col-12">
                <div class="input-wrapper">
                  <input
                    v-model="formData.name"
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Name"
                    :class="{ error: v$.name.$errors.length }"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.name.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-lg-6">
                <div class="input-wrapper">
                  <VueTelInput
                    v-model="formData.mobileNumber"
                    :inputOptions="{ placeholder: 'Mobile Number' }"
                    :class="{ error: v$.mobileNumber.$errors.length }"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.mobileNumber.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-lg-6">
                <div class="input-wrapper">
                  <input
                    v-model="formData.email"
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email"
                    :class="{ error: v$.email.$errors.length }"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.email.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-lg-12">
                <div class="input-wrapper">
                  <vSelect
                    v-model="formData.subject"
                    :options="subjectList"
                    id="subject"
                    name="subject"
                    placeholder="Subject"
                    :searchable="false"
                    :clearable="false"
                    :class="{ error: v$.subject.$errors.length }"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.subject.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-lg-12">
                <div class="input-wrapper">
                  <textarea
                    v-model="formData.message"
                    type="textarea"
                    id="message"
                    name="message"
                    placeholder="Message (e.g. I want to know the rate for private event"
                    rows="5"
                    :class="{ error: v$.message.$errors.length }"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.message.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-lg-12">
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
    <div class="col-lg-6">
      <AntiVeeFormInput
        name="mobileNumber"
        type="text"
        placeholder="Mobile Number"
      />
    </div>
    <div class="col-lg-6">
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
