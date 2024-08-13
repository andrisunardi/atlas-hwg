<script setup lang="ts">
import "vue-tel-input/vue-tel-input.css"
import "@vuepic/vue-datepicker/dist/main.css"
import "vue-select/dist/vue-select.css"

import { useVuelidate } from "@vuelidate/core"
import { required, email, minLength } from "@vuelidate/validators"
import { VueTelInput } from "vue-tel-input"
import Datepicker from "@vuepic/vue-datepicker"
import vSelect from "vue-select"

definePageMeta({
  layout: "login",
  middleware: "auth-protection",
})

const _page = usePage()
const pagedata: any = await _page.getPage(undefined, "register")

// ======================== SEO ===========================
useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// ======================== SEO ===========================

const cookieRegisterForm = useCookie("tempRegisterForm", {
  maxAge: 3600,
})
const isRegisterForm = cookieRegisterForm.value

const router = useRouter()
const route = useRoute()
const store = useReservation()

const fromLoginAccountId = route?.query?.accountId
const accountType = fromLoginAccountId
  ? validateAccountId(fromLoginAccountId)
  : null

console.log("fromLoginAccountId", fromLoginAccountId)

const formData = ref({
  fullname: isRegisterForm?.fullname || "",
  email:
    isRegisterForm?.email ||
    (accountType === "email" && fromLoginAccountId) ||
    "",
  nationality: isRegisterForm?.nationality || "",
  mobileNumber:
    isRegisterForm?.mobileNumber ||
    (accountType === "WhatsApp" && fromLoginAccountId) ||
    "",
  date: isRegisterForm?.date || "",
  gender: isRegisterForm?.gender || "",
})

const rules = {
  fullname: { required, minLength: minLength(6) },
  email: { required, email },
  nationality: { required },
  mobileNumber: { required, minLength: minLength(10) },
  date: { required },
  gender: { required },
}

const v$ = useVuelidate(rules, formData)

const handleError = (errors: any) => {
  if (errors.length > 0) return "error"
  return ""
}

const submitForm = async () => {
  v$.value.$touch() // Trigger validation

  // If there are pending validations or errors, don't submit the form
  if (v$.value.$pending || v$.value.$error) {
    v$.value.$errors.forEach((err) => {
      dataLayer({
        event: "error_fill_register_detail",
        field_location: "Register",
        field_name: err.$property, // Phone Number, Date of Birth
      })
    })
    return
  }

  cookieRegisterForm.value = JSON.stringify(formData.value)

  // const registerRes = await authApi.handleRegister("email", formData.value)

  router.push("/account/register/otp-method")
}

const handleFieldDataLayer = (name: string, type: string) => {
  console.log("datalayer run")
  dataLayer({
    event: "field_personal_data_click",
    field_location: "Register",
    field_name: name, // Phone Number, E-mail, Nationality
    field_type: type, // Text Box, Text Box, Drop Down List
    field_section: "Register",
  })
}

onMounted(() => {
  store.getNationality()

  dataLayer({
    event: "landing_registration",
  })

  if (route.query.status === "not-found")
    useNuxtApp().$toast["error"](`<b>User not Found.</b>`)
})
</script>

<template>
  <div>
    <section class="sc-login py-main">
      <div class="container mw-sm">
        <div class="login-wrapper">
          <div class="header">
            <h1 class="text-secondary">REGISTER</h1>
            <p>
              This email will be used the next time you login to make your
              experience extraordinary.
            </p>
          </div>
          <form class="form" @submit.prevent="submitForm">
            <div class="form-row">
              <div class="col-12">
                <div
                  class="input-wrapper"
                  @click="handleFieldDataLayer('fullname', 'Text Box')"
                >
                  <input
                    v-model="formData.fullname"
                    type="text"
                    id="fullname"
                    name="fullname"
                    placeholder="Full Name"
                    :class="handleError(v$.fullname.$errors)"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.fullname.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-12">
                <div
                  class="input-wrapper"
                  @click="handleFieldDataLayer('email', 'Text Box')"
                >
                  <input
                    v-model="formData.email"
                    type="text"
                    id="email"
                    name="email"
                    placeholder="Email"
                    :class="handleError(v$.email.$errors)"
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
              <div class="col-12">
                <div
                  class="input-wrapper"
                  @click="handleFieldDataLayer('nationality', 'Dropdown List')"
                >
                  <vSelect
                    v-model="formData.nationality"
                    :options="store.nationality"
                    id="nationality"
                    name="nationality"
                    placeholder="Nationality"
                    :searchable="true"
                    :clearable="false"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.nationality.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-12">
                <div
                  class="input-wrapper"
                  @click="handleFieldDataLayer('mobileNumber', 'Text Box')"
                >
                  <VueTelInput
                    v-model="formData.mobileNumber"
                    :inputOptions="{
                      placeholder: 'Mobile Number',
                      showDialCode: false,
                    }"
                    :class="handleError(v$.mobileNumber.$errors)"
                    mode="international"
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
                    v-model="formData.date"
                    placeholder="Date of Birth (dd-mm-yyyy)"
                    format="dd-MM-yyyy"
                    auto-apply
                    :max-date="new Date()"
                    :class="handleError(v$.date.$errors)"
                    @open="handleFieldDataLayer('dateOfBirth', 'Date Picker')"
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
                </div>
              </div>
              <div class="col-12 mb-3">
                <p class="mb-1">Gender</p>
                <div
                  class="d-flex"
                  :style="{ gap: '1rem' }"
                  @click="handleFieldDataLayer('gender', 'Radio')"
                >
                  <div class="cursor-pointer">
                    <input
                      type="radio"
                      id="male"
                      value="1"
                      class="mr-2"
                      v-model="formData.gender"
                    />
                    <label class="cursor-pointer mb-0" for="male">Male</label>
                  </div>
                  <div class="cursor-pointer">
                    <input
                      type="radio"
                      id="female"
                      value="2"
                      class="mr-2"
                      v-model="formData.gender"
                    />
                    <label class="cursor-pointer mb-0" for="female">
                      Female
                    </label>
                  </div>
                </div>
                <div
                  class="input-errors"
                  v-for="error of v$.gender.$errors"
                  :key="error.$uid"
                >
                  <span class="font-size-12px text-danger">
                    {{ error.$message }}
                  </span>
                </div>
              </div>
              <div class="col-12">
                <AntiButton
                  type="submit"
                  variant="primary"
                  class="btn-block mb-3"
                  @click="
                    () => {
                      dataLayer({
                        event: 'click_continue_register',
                      })
                    }
                  "
                >
                  Continue
                </AntiButton>
                <div class="d-flex justify-content-center">
                  <span>
                    Have an account?
                    <nuxt-link
                      to="/account/login"
                      class="text-secondary font-weight-bold"
                    >
                      Login
                    </nuxt-link>
                  </span>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
