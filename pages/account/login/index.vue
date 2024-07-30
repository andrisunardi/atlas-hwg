<script setup lang="ts">
import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"
import { formatGoogleDate } from "@/utils/Utils"
import {
  useTokenClient,
  type AuthCodeFlowSuccessResponse,
  type AuthCodeFlowErrorResponse,
} from "vue3-google-signin"
import axios from "axios"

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
const isLoading = ref(false)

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
  if (v$.value.$pending || v$.value.$error) return

  // await authApi.handleOtp(formData.value.accountId)
  isLoading.value = true
  const cookieAccountId = useCookie("tempAccountId") // get token from cookies
  cookieAccountId.value = formData.value.accountId
  const res = await authApi.handleOtp(formData.value.accountId)

  console.log("res", res)

  if (res.status === 200) router.push("/account/login/verification")
  else if (res.status === 400) router.push("/account/register?status=not-found")
  else useNuxtApp().$toast["error"](`<b>${res.message}</b>`)

  isLoading.value = false
}

// ============ GOOGLE LOGIN =============
// const fetchUserInfo = async (accessToken: any) => {
//   try {
//     const response = await fetch(
//       "https://people.googleapis.com/v1/people/me?personFields=emailAddresses,names,phoneNumbers,genders,birthdays",
//       {
//         headers: {
//           Authorization: `Bearer ${accessToken}`,
//         },
//       }
//     )
//     const data = await response.json()
//     return data
//   } catch (error) {
//     console.error("Error fetching phone number:", error)
//   }
// }

const handleOnSuccess = async (response: AuthCodeFlowSuccessResponse) => {
  const { access_token } = response

  if (access_token) {
    // const data = await fetchUserInfo(access_token)

    const { data } = await axios.get(
      "https://www.googleapis.com/oauth2/v3/userinfo",
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      }
    )

    console.log("data", data)

    const sendData = {
      name: data?.name,
      email: data?.email,
      google_uuid: data?.sub,
    }

    // const sendData = {
    //   name: data?.names[0]?.displayName,
    //   gender: data?.genders[0]?.value === "male" ? 1 : 2,
    //   email: data?.emailAddresses[0]?.value,
    //   phone: data?.phoneNumbers[0]?.value,
    //   date_of_birth: formatGoogleDate(data?.birthdays[0]?.date),
    //   nationality_id: 260, // dummy data
    //   uuid: uuid?.sub,
    // }

    // console.log("sendData", sendData)

    const res = await authApi.handleGoogleLogin(sendData)

    console.log("res", res)

    if (res?.status === 200) {
      router.push("/beach-club?loggedIn=1")
    }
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
</script>

<template>
  <div>
    <section class="sc-login py-main">
      <div class="container mw-sm">
        <div class="login-wrapper">
          <div class="header">
            <h1 class="text-secondary">LOGIN</h1>
            <p>Welcome to Atlas Beach Club</p>
          </div>
          <button
            :disabled="!isReady"
            @click="() => login()"
            class="btn btn-google mb-1"
          >
            <img src="/img/common/img_icon-google.png" alt="google" />
            <span> Connect with Google </span>
          </button>
          <!-- <GoogleSignInButton
            class="login-google"
            @success="handleLoginSuccess"
            @error="handleLoginError"
          ></GoogleSignInButton> -->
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
                  :class="isLoading ? 'loading' : ''"
                >
                  Continue
                </AntiButton>
                <div class="d-flex justify-content-center">
                  <span>
                    Don't have an account?
                    <nuxt-link
                      to="/account/register"
                      class="text-secondary font-weight-bold"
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
