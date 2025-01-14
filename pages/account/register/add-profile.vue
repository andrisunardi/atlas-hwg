<script setup lang="ts">
// import "vue-tel-input/vue-tel-input.css"
// import "@vuepic/vue-datepicker/dist/main.css"
// import "vue-select/dist/vue-select.css"

import { useVuelidate } from "@vuelidate/core"
import { required, email, minLength } from "@vuelidate/validators"
import { VueTelInput } from "vue-tel-input"
import Datepicker from "@vuepic/vue-datepicker"
import vSelect from "vue-select"

import { handleCountryChange, handleVueTelInput } from "@/utils/Utils"

definePageMeta({
  layout: "login",
  // middleware: "auth-protection",
})

const _page = usePage()
const authApi = useAuth()
const store = useReservation()
const pagedata: any = await _page.getPage(undefined, "register")
const accountInfo = computed(() => authApi.accountInfo).value

const router = useRouter()

const isLoading = ref<boolean>(false)

await store.getNationality()

// ======================== SEO ===========================
useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// ======================== SEO ===========================

const formData = ref({
  name: accountInfo?.name || "",
  email: accountInfo?.email || "",
  nationality: "",
  mobileNumber: "",
  date: "",
  gender: "",
})

const rules = {
  name: { required, minLength: minLength(6) },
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

  isLoading.value = true
  const { status } = await authApi.handleEditProfile(formData.value)

  if (status === 200) {
    router.push("/beach-club?loggedIn=1")
  }

  isLoading.value = false
}

const handleFieldDataLayer = (name: string, type: string) => {
  dataLayer({
    event: "field_personal_data_click",
    field_location: "Register",
    field_name: name, // Phone Number, E-mail, Nationality
    field_type: type, // Text Box, Text Box, Drop Down List
    field_section: "Register",
  })
}

onMounted(() => {
  dataLayer({
    event: "landing_registration",
  })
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
                  @click="handleFieldDataLayer('name', 'Text Box')"
                >
                  <input
                    v-model="formData.name"
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Full Name"
                    :class="handleError(v$.name.$errors)"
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
                      showDialCode: true,
                    }"
                    :class="handleError(v$.mobileNumber.$errors)"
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
                  :class="isLoading ? 'loading' : ''"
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
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
