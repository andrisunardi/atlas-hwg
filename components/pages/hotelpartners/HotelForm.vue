<script setup lang="ts">
// import "vue-tel-input/vue-tel-input.css"
// import "@vuepic/vue-datepicker/dist/main.css"
// import "vue-select/dist/vue-select.css"

import vSelect from "vue-select"
import { VueTelInput } from "vue-tel-input"
import Datepicker from "@vuepic/vue-datepicker"
import moment from "moment-timezone"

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

const nuxtApp = useNuxtApp()
const route = useRoute()
const _contact = useContact()
const _hotel = useHotel()

const submitting = ref(false)
const renderMenu = ref(false)

const isNoHotel = route?.query?.no_hotel
const formData = ref({
  name: "",
  mobileNumber: "",
  date: "",
  email: "",
  hotel: isNoHotel ? "" : _hotel.formHotel.name || "",
  guest: "",
  message: "",
})

const rules = {
  name: { required },
  mobileNumber: { required },
  date: { required },
  email: { required },
  guest: { required },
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
      hotel_id: isNoHotel ? null : _hotel.formHotel.hotel_id,
      type: isNoHotel ? 1 : _hotel.formHotel.type,
      name: formData.value.name,
      phone: formData.value.mobileNumber,
      email: formData.value.email,
      package: isNoHotel ? "No Hotel" : _hotel.formHotel.package,
      arrival_date: moment(formData.value.date).format("YYYY-MM-DD"),
      pax: parseInt(formData.value.guest),
      notes: formData.value.message,
    }

    const submitForm = await _hotel.handleSubmit(postData)
    // Your form submission logic here

    if (submitForm.status === 200) {
      nuxtApp.$toast["success"](`<b>MESSAGE SENT!</b>\n${submitForm.message}`)

      dataLayer({
        event: "click_send_message",
        selected_hotel: _hotel.formHotel.name,
        date_visit: moment(formData.value.date).format("YYYY-MM-DD"),
        total_guests: `${formData.value.guest} PERSONS`,
      })

      formData.value.name = ""
      formData.value.mobileNumber = ""
      formData.value.email = ""
      formData.value.message = ""
      formData.value.guest = ""
      formData.value.date = ""

      v$.value.$reset()
    }
  } finally {
    submitting.value = false
  }
}

const fieldDataLayer = (name: string, type: string = "Text Box") => {
  dataLayer({
    event: "field_personal_data_click",
    field_location: "Luxury Booking",
    field_name: name, //mobile number, email, select hotel name, arrival date, etc
    field_type: type,
    field_section: "Luxuy Booking",
  })
  // meta
  dataLayer({
    event: "field_personal_data_click_477594907087579",
    meta_event: "Field_Personal_Data",
  })
  // tiktok
  dataLayer({
    event: "field_personal_data_click_7246300868616716289",
    tiktok_trigger_event: "field_personal_data_click",
  })
}

onMounted(async () => {
  renderMenu.value = true
})
</script>
<template>
  <section v-if="renderMenu" class="sc-contactus-header pb-main">
    <div class="container">
      <AntiBreadcrumb class="pb-3" path="/contact-us" />
      <div class="row">
        <div class="col-lg-5">
          <h1 class="contact-title">{{ data.title }}</h1>
          <p class="mb-0">
            {{ data.text }}
          </p>
          <div class="row row-contact">
            <div v-for="(item, i) in data.contactList" class="col-12" :key="i">
              <label>{{ item.label }}</label>
              <div>
                <a
                  :href="item.url"
                  target="_blank"
                  class="btn-link contact-link"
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
                    @click="() => fieldDataLayer('name')"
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
                    @click="() => fieldDataLayer('mobileNumber')"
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
                    @click="() => fieldDataLayer('email')"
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
              <div v-if="!isNoHotel" class="col-lg-12">
                <div class="input-wrapper">
                  <NuxtImg
                    loading="lazy"
                    src="/img/offers/icon/hotel.svg"
                    class="img-fluid input-icon"
                    alt="hotel"
                  />
                  <input
                    v-model="formData.hotel"
                    type="text"
                    id="hotel"
                    name="hotel"
                    placeholder="Hotel"
                    class="input-padding"
                    :disabled="true"
                  />
                </div>
              </div>
              <div class="col-md-6">
                <div class="input-wrapper">
                  <Datepicker
                    v-model="formData.date"
                    placeholder="Arrival Date"
                    input-class-name="input-padding"
                    auto-apply
                    format="dd-MM-yyyy"
                    :min-date="new Date()"
                    @click="() => fieldDataLayer('date', 'datepicker')"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.date.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                  <NuxtImg
                    loading="lazy"
                    src="/img/offers/icon/calendar.svg"
                    class="img-fluid input-icon"
                    alt="calendar"
                  />
                </div>
              </div>
              <div class="col-lg-6">
                <div class="input-wrapper">
                  <NuxtImg
                    loading="lazy"
                    src="/img/offers/icon/people.svg"
                    class="img-fluid input-icon"
                    alt="people"
                  />
                  <input
                    v-model="formData.guest"
                    type="number"
                    id="guest"
                    name="guest"
                    placeholder="Total Guest"
                    class="input-padding"
                    :class="{ error: v$.guest.$errors.length }"
                    @click="() => fieldDataLayer('guest')"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.guest.$errors"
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
                    @click="() => fieldDataLayer('message', 'textarea')"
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
