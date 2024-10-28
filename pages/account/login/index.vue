<script setup lang="ts">
import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"
import {
  useTokenClient,
  type AuthCodeFlowSuccessResponse,
  type AuthCodeFlowErrorResponse,
} from "vue3-google-signin"
import axios from "axios"

import { dataLayer } from "@/utils/Utils"

definePageMeta({
  layout: "login",
  middleware: "auth-protection",
})

const _page = usePage()
const pagedata: any = await _page.getPage(undefined, "login")

// ======================== SEO ===========================
useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// ======================== SEO ===========================

const router = useRouter()
const authApi = useAuth()
const isLoading = ref<string | null>(null)

const formData = ref({
  accountId: "",
})

const rules = {
  accountId: { required },
}

const v$ = useVuelidate(rules, formData)

const submitForm = async () => {
  v$.value.$touch() // Trigger validation

  // If there are pending validations or errors, don't submit the form
  if (v$.value.$pending || v$.value.$error) {
    v$.value.$errors.forEach((err) => {
      dataLayer({
        event: "error_login_personal_data",
        field_location: "Login",
        field_name: err.$property, // Phone Number, Date of Birth
      })
    })
    return
  }

  // await authApi.handleOtp(formData.value.accountId)

  dataLayer({
    event: "click_submit_login",
  })

  isLoading.value = "submit"
  const cookieAccountId = useCookie("tempAccountId") // get token from cookies
  cookieAccountId.value = formData.value.accountId
  const res = await authApi.handleOtp(formData.value.accountId)

  if (res.status === 200) router.push("/account/login/verification")
  else if (res.status === 422 || res.status === 400) {
    const cookieRegisterForm = useCookie("tempRegisterForm")
    cookieRegisterForm.value = null
    _page.handleSendToast("error", `<b>${res.message}</b>`)
    router.push(`/account/register?accountId=${formData.value.accountId}`)
  } else useNuxtApp().$toast["error"](`<b>${res.message}</b>`)

  isLoading.value = null
}

// ============ GOOGLE LOGIN =============
const handleOnSuccess = async (response: AuthCodeFlowSuccessResponse) => {
  const { access_token } = response

  dataLayer({
    event: "choose_login_method",
    button_click: "Connect With Google",
  })

  isLoading.value = "google"

  if (access_token) {
    const { data } = await axios.get(
      "https://www.googleapis.com/oauth2/v3/userinfo",
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      }
    )

    const sendData = {
      name: data?.name,
      email: data?.email,
      google_uuid: data?.sub,
    }

    const res = await authApi.handleGoogleLogin(sendData)

    if (res?.status === 200) {
      if (res?.user?.phone) {
        dataLayer({
          subscription: res?.user?.membership?.package?.name || "No Membership", // Atlantis
        })

        _page.handleSendToast(
          "success",
          `<b>WELCOME TO ATLAS BEACH FEST!</b>\n<span>SEASIDE LUXURY AWAITS</span>`
        )
        router.push("/beach-club")
      } else router.push("/account/register/add-profile")
    }

    isLoading.value = null
  }
}

const handleOnError = (errorResponse: AuthCodeFlowErrorResponse) => {
  console.log("Error: ", errorResponse)
}

const { isReady, login } = useTokenClient({
  onSuccess: handleOnSuccess,
  onError: handleOnError,
  // scope:
  //   "https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/user.phonenumbers.read https://www.googleapis.com/auth/user.gender.read https://www.googleapis.com/auth/user.birthday.read",
  // // other options
})
// ============ GOOGLE LOGIN =============

// onMounted(() => {
//   const deviceDetector = new DeviceDetector()
//   const device = deviceDetector.parse(window.navigator.userAgent)

//   console.log(device)
// })
</script>

<template>
  <div>
    <section class="sc-login py-main">
      <div class="container mw-sm">
        <div class="login-wrapper">
          <div class="header">
            <h1 class="text-secondary">LOGIN</h1>
            <p>Welcome to Atlas Beach Fest</p>
          </div>
          <AntiButton
            variant=""
            :disabled="!isReady || isLoading === 'google'"
            @click="() => login()"
            class="btn-google mb-1"
            :class="isLoading === 'google' ? 'loading' : ''"
          >
            <NuxtImg
              loading="lazy"
              src="/img/common/img_icon-google.png"
              class="mr-2"
              alt="google"
            />
            <span> Connect with Google </span>
          </AntiButton>
          <p
            class="text-gray-500 text-uppercase text-center font-size-12px font-weight-bold mb-0"
          >
            Faster, recommended
          </p>
          <div class="line-dashed">
            <div class="dashed" />
            <span class="text">OR</span>
          </div>
          <form class="form" @submit.prevent="submitForm">
            <div class="form-row">
              <div class="col-12">
                <div class="input-wrapper mb-5">
                  <input
                    v-model="formData.accountId"
                    type="text"
                    id="accountId"
                    name="accountId"
                    placeholder="Email / Mobile Number"
                    @click="
                      () => {
                        dataLayer({
                          event: 'choose_login_method',
                          button_click: 'Email / Mobile Number',
                        })
                        dataLayer({
                          event: 'field_personal_data_click',
                          field_location: 'Login',
                          field_name: 'Email or Phone Number',
                          field_type: 'Text Box',
                          field_section: 'Login',
                        })
                      }
                    "
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.accountId.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-12">
                <AntiButton
                  type="submit"
                  variant="primary"
                  class="btn-block mb-3"
                  :class="isLoading === 'submit' ? 'loading' : ''"
                >
                  Continue
                </AntiButton>
                <div class="d-flex justify-content-center">
                  <span>
                    Don't have an account?
                    <nuxt-link
                      to="/account/register"
                      class="text-secondary font-weight-bold"
                      @click="
                        () => {
                          dataLayer({
                            event: 'click_register_now',
                          })
                        }
                      "
                    >
                      Register Now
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
