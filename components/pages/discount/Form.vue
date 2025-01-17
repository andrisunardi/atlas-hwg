<script setup lang="ts">
import {
  required,
  email,
  maxLength,
  minLength,
  helpers,
} from "@vuelidate/validators"
import { useVuelidate } from "@vuelidate/core"
import { VueTelInput } from "vue-tel-input"
import Datepicker from "@vuepic/vue-datepicker"
import dayjs from "dayjs"
import {
  phoneNumberValidation,
  nameValidation,
} from "@/utils/form-validation-helpers"
import { handleVueTelInput, handleCountryChange } from "@/utils/Utils"

const route = useRoute()
const page = usePage()
const outlet_id = page.getOutletId
const _contact = useContact()
const submitting = ref(false)
const nuxtApp = useNuxtApp()

const isSuperClub = computed(() => route.path.includes("super-club"))

const formData = reactive({
  name: "",
  mobileNumber: "",
  email: "",
  date_of_birth: "",
})

const rules = {
  name: {
    required,
    minLength: minLength(2),
    maxLength: maxLength(50),
    nameValidation,
  },
  mobileNumber: {
    required,
    minLength: minLength(8),
    maxLength: maxLength(20),
    phoneNumberValidation,
  },
  email: { required, email },
  date_of_birth: { required },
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
      contact_subject_id: isSuperClub.value ? 47 : 46, // confirmed to use 7 as default for discount promo, 7 means others
      date_of_birth: dayjs(formData.date_of_birth).format("YYYY-MM-DD"),
      message: `50 Off Discount - ${formData.name}`,
    }

    const submitForm = await _contact.handleSubmit(postData)
    // Your form submission logic here

    if (submitForm.status === 200) {
      nuxtApp?.$toast["success"](`<b>MESSAGE SENT!</b>\n${submitForm.message}`)
      dataLayer({
        event: "click_send_message",
      })

      formData.name = ""
      formData.mobileNumber = ""
      formData.email = ""
      formData.date_of_birth = ""

      v$.value.$reset()
    }
  } finally {
    submitting.value = false
  }
}

const inputDataLayer = (field_name: string, field_type: string) => {
  dataLayer({
    event: "field_personal_data_click",
    field_location: "50 Percent Off",
    field_name: field_name,
    field_type: field_type,
    field_section: "50 Percent Off",
  })
}
</script>
<template>
  <section class="sc-discount-form">
    <div class="container">
      <div class="reservation-card">
        <h5>FILL IN YOUR DETAILS</h5>

        <h6>CONTACT DETAILS</h6>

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
                  @click="inputDataLayer('Name', 'Text Box')"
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
            <div class="col-12">
              <div class="input-wrapper">
                <VueTelInput
                  v-model="formData.mobileNumber"
                  :inputOptions="{
                    placeholder: 'Mobile Number',
                    showDialCode: true,
                  }"
                  :class="{ error: v$.mobileNumber.$errors.length }"
                  mode="international"
                  @click="inputDataLayer('Phone Number', 'Text Box')"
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
            <div class="col-12">
              <div class="input-wrapper">
                <Datepicker
                  v-model="formData.date_of_birth"
                  placeholder="Date of Birth (dd-mm-yyyy)"
                  format="dd-MM-yyyy"
                  auto-apply
                  :enable-time-picker="false"
                  :max-date="new Date()"
                  @click="inputDataLayer('Date of Birth', 'Date Box')"
                />
                <div
                  class="input-errors"
                  v-for="error of v$.date_of_birth.$errors"
                  :key="error.$uid"
                >
                  <span class="font-size-12px text-danger">
                    {{ error.$message }}
                  </span>
                </div>
              </div>
            </div>
            <div class="col-12">
              <div class="input-wrapper">
                <input
                  v-model="formData.email"
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  :class="{ error: v$.email.$errors.length }"
                  @click="inputDataLayer('Email', 'Text Box')"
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
                <span class="font-size-12px"
                  >Reservation confirmation will be sent to this email after
                  payment is complete.</span
                >
              </div>
            </div>
            <div class="col-12">
              <AntiButton
                variant="primary"
                className="btn-block"
                type="submit"
                :disabled="submitting"
              >
                Send Message
              </AntiButton>
            </div>
          </div>
        </form>
      </div>
      <div class="term-conditon">
        <span>Terms and Conditions Applied</span>
      </div>
    </div>
  </section>
</template>

<style></style>
