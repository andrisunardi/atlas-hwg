<script setup>
import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"
import { VueTelInput } from "vue-tel-input"
import vSelect from "vue-select"
import { useModal } from "vue-final-modal"
import ModalWork from "@/components/pages/career/detail/modal/modal-work.vue"

import { handleCountryChange, handleVueTelInput } from "@/utils/Utils"

definePageMeta({
  layout: "login",
})

const preferencesList = [
  { id: 1, label: "Freelancer", value: "Freelancer" },
  { id: 2, label: "Daily Worker", value: "Daily Worker" },
  { id: 3, label: "Staff", value: "Staff" },
]

const route = useRoute()
const slug = route?.params?.slug

const { open: openWork, close } = useModal({
  component: ModalWork,
  attrs: computed(() => {
    return {
      onClose() {
        close()
      },
    }
  }),
})

const formData = reactive({
  file: null,
  fullName: "",
  mobileNumber: "",
  email: "",
  address: "",
  city: "",
  preferences: "",
  compensation: "",
})

// Vuelidate validation rules
const rules = {
  fullName: { required },
  mobileNumber: { required },
  email: { required, email },
  address: { required },
  city: { required },
  preferences: { required },
  compensation: {},
}

// Vuelidate instance
const $v = useVuelidate(rules, formData)
</script>

<template>
  <div>
    <div class="sc-career-submit">
      <div class="container">
        <AntiBreadcrumb
          class="mb-4"
          :path="`/beach-club/career/${slug}/submit-application`"
        />
      </div>
      <div class="container mw-lg">
        <div class="row mb-5">
          <div class="col-md-6">
            <h1 class="career-title-submit">SOCIAL MEDIA COORDINATOR</h1>
          </div>
          <div class="col-md-6">
            <div class="career-info">
              <div class="row">
                <div class="col-4 d-flex justify-content-between">
                  <h5 class="label">Job Type</h5>
                  <span>:</span>
                </div>
                <div class="col-8">
                  <h6 class="info">Full-Time, Part-Time</h6>
                </div>
              </div>
              <div class="row">
                <div class="col-4 d-flex justify-content-between">
                  <h5 class="label mb-0">Location</h5>
                  <span>:</span>
                </div>
                <div class="col-8">
                  <h6 class="info mb-0">Badung, Bali</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="mb-4">
          <h2 class="text-secondary text-uppercase mb-1">
            Submit your application
          </h2>
          <p class="text-secondary font-size-14px">
            Please fill out the application form below and let us know why you’d
            be the perfect fit for our vibrant and dynamic team.
          </p>
        </div>
        <form class="form" id="form-submittion">
          <div class="form-career-wrapper">
            <h4 class="form-career-label mb-4">Resume/cv</h4>
          </div>
          <div class="form-career-wrapper">
            <h4 class="form-career-label mb-4">Personal Information</h4>
            <div class="form-row">
              <div class="col-md-6">
                <div class="input-wrapper">
                  <input
                    v-model="formData.fullName"
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Full Name"
                  />
                  <div
                    class="input-errors"
                    v-for="error of $v.fullName.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="input-wrapper">
                  <VueTelInput
                    v-model="formData.mobileNumber"
                    :inputOptions="{
                      placeholder: 'Mobile Number',
                      showDialCode: true,
                    }"
                    mode="international"
                    :autoFormat="false"
                    v-on:country-changed="
                      (e) => handleCountryChange(e, formData, 'mobileNumber')
                    "
                    @input="() => handleVueTelInput(formData, 'mobileNumber')"
                  />
                  <div
                    class="input-errors"
                    v-for="error of $v.mobileNumber.$errors"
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
                    placeholder="E-mail"
                  />

                  <div
                    class="input-errors"
                    v-for="error of $v.email.$errors"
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
                    v-model="formData.address"
                    type="text"
                    id="address"
                    name="address"
                    placeholder="Address"
                  />

                  <div
                    class="input-errors"
                    v-for="error of $v.address.$errors"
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
                    v-model="formData.city"
                    type="text"
                    id="city"
                    name="city"
                    placeholder="City"
                  />

                  <div
                    class="input-errors"
                    v-for="error of $v.city.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-md-12">
                <div class="input-wrapper">
                  <vSelect
                    v-model="formData.preferences"
                    :options="preferencesList"
                    id="preferences"
                    name="preferences"
                    placeholder="Preferences"
                    :searchable="false"
                    :clearable="false"
                  />
                  <div
                    class="input-errors"
                    v-for="error of $v.preferences.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-md-12">
                <div
                  class="input-wrapper"
                  @click="handleFieldDataLayer('message', 'Text Box')"
                >
                  <textarea
                    v-model="formData.compensation"
                    type="textarea"
                    id="compensation"
                    name="compensation"
                    placeholder="Desired Compensation / Expectation Benefit"
                    rows="5"
                  />
                  <div
                    class="input-errors"
                    v-for="error of $v.compensation.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="form-career-wrapper">
            <div class="d-flex justify-content-between align-items-center">
              <h4 class="form-career-label mb-0">WORK EXPERIENCE</h4>
              <AntiButton variant="outline-primary" @click="openWork">
                <i class="ail ai-plus text-primary mr-2" />
                <span>Add</span>
              </AntiButton>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
