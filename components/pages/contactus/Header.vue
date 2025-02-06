<script setup lang="ts">
import "vue-tel-input/vue-tel-input.css"
import "vue-select/dist/vue-select.css"

import vSelect from "vue-select"
import { VueTelInput } from "vue-tel-input"

import { useVuelidate } from "@vuelidate/core"
import { required, email, maxLength } from "@vuelidate/validators"
import {
  countWords,
  dataLayer,
  handleCountryChange,
  handleVueTelInput,
} from "@/utils/Utils"

const { data } = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const page = usePage()
const outlet_id = page.getOutletId
const nuxtApp = useNuxtApp()

const _contact = useContact()

const submitting = ref(false)
const route = useRoute()

await _contact.getSubject(outlet_id)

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
  message: { required, maxLength: maxLength(1000) },
}

const v$ = useVuelidate(rules, formData)

const submitForm = async () => {
  try {
    submitting.value = true
    v$.value.$touch() // Trigger validation

    if (v$.value.$pending || v$.value.$error) {
      // If there are pending validations or errors, don't submit the form
      return
    }

    const postData = {
      outlet_id: outlet_id,
      name: formData.name,
      phone: formData.mobileNumber,
      email: formData.email,
      contact_subject_id: formData?.subject?.code,
      message: formData.message,
    }

    const submitForm = await _contact.handleSubmit(postData)
    // Your form submission logic here

    if (submitForm.status === 200) {
      nuxtApp?.$toast["success"](`<b>MESSAGE SENT!</b>\n${submitForm.message}`)
      dataLayer({
        event: "contact_us_submit",
      })

      formData.name = ""
      formData.mobileNumber = ""
      formData.email = ""
      formData.subject = ""
      formData.message = ""

      v$.value.$reset()
    }
  } finally {
    submitting.value = false
  }
}

const listSubject = computed(() => [
  ..._contact.subjectList.map((item: any) => ({
    label: item.name,
    code: item.id,
  })),
])

watchEffect(() => {
  const subject_contact_id = route.query.subject_contact_id

  if (subject_contact_id) {
    const get_subject = listSubject.value.find(
      (x: any) => x.code === parseInt(subject_contact_id)
    )

    if (get_subject) {
      formData.subject = get_subject
    }
  }
})
</script>
<template>
  <section class="sc-contactus-header pb-main">
    <div class="container">
      <AntiBreadcrumb class="pb-3" path="/contact-us" />
      <div class="row">
        <div class="col-lg-5">
          <h2 class="contact-title">{{ data.title }}</h2>
          <p class="mb-0">
            {{ data.text }}
          </p>
          <div class="row row-contact">
            <div v-for="(item, i) in data.contactList" class="col-12" :key="i">
              <h2>{{ item.label }}</h2>
              <div>
                <a
                  :href="item.url"
                  target="_blank"
                  class="btn-link contact-link mb-3"
                >
                  {{ item.text }}
                </a>
              </div>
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
                    :inputOptions="{
                      placeholder: 'Mobile Number',
                      showDialCode: true,
                    }"
                    :class="{ error: v$.mobileNumber.$errors.length }"
                    mode="international"
                    :autoFormat="false"
                    v-on:country-changed="
                      (e) => handleCountryChange(e, formData, 'mobileNumber')
                    "
                    @input="() => handleVueTelInput(formData, 'mobileNumber')"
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
                    id="subject"
                    name="subject"
                    placeholder="Subject"
                    :options="listSubject"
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
                    placeholder="Message (e.g. I want to know the rate for private event)"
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
                  <span class="font-size-12px">
                    Total characters: {{ formData.message.length }}
                  </span>
                </div>
              </div>
              <div class="col-lg-12">
                <AntiButton
                  variant="primary"
                  className="float-right"
                  type="submit"
                  :disabled="submitting"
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
