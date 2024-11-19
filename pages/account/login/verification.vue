<script setup lang="ts">
import DeviceDetector from "device-detector-js"
import { maskAccountId, validateAccountId } from "@/utils/Utils"

definePageMeta({
  layout: "login",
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

const falseOtpAnim = ref(false)
const count = ref(60)
let intervalId: any = null

const cookieAccountId = useCookie("tempAccountId") // get token from cookies
const accountIdValue = cookieAccountId.value || ""
const accountType = validateAccountId(accountIdValue)

const isLoading = ref(false)
const inputRef = ref("")
const focusInput = () => {
  const getInput = document.getElementById("code")
  if (getInput) getInput.focus()
}

const inputChange = (e: any) => {
  if (e.target.value.length <= 6) inputRef.value = e.target.value
  if (e.target.value.length >= 6) document.getElementById("code")?.blur()
}

const handleResend = async () => {
  const res = await authApi.handleOtp(accountIdValue)
  if (res.status !== 200) _page.handleToast("error", res.message)

  count.value = 60
}

const minutes = () => {
  const mins = Math.floor(count.value / 60)
  return mins < 10 ? "0" + mins : mins
}
const seconds = () => {
  const secs = count.value % 60
  return secs < 10 ? "0" + secs : secs
}

// const handleGetOtp = async (accountId: string) => {
//   if (accountId) await authApi.handleOtp(accountId)
// }

onMounted(() => {
  focusInput()
  intervalId = setInterval(() => {
    if (count.value > 0) count.value--
  }, 1000)
  // Update every second
})

onUnmounted(() => clearInterval(intervalId))

watch(inputRef, async () => {
  if (inputRef.value.length === 6) {
    isLoading.value = true
    dataLayer({
      event: "enter_otp_code",
      content_section: `Login - ${accountType}`, // Phone Number
      content_title: "Verification",
    })

    try {
      const loginRes = await authApi.handleLogin(inputRef.value, accountIdValue)

      dataLayer({
        subscription:
          loginRes?.user?.membership?.package?.name || "No Membership", // Atlantis
      })

      if (loginRes.status === 200) {
        cookieAccountId.value = null
        dataLayer({
          event: "login_success",
          field_name: accountType,
        })

        window.location.href = "/beach-club?login=success"
      } else {
        falseOtpAnim.value = true
        inputRef.value = ""
        document.getElementById("code")?.focus()
        setTimeout(() => {
          falseOtpAnim.value = false
        }, 1000)
      }
    } catch (error) {
      falseOtpAnim.value = true
      inputRef.value = ""
      document.getElementById("code")?.focus()
    } finally {
      isLoading.value = false
    }
  }
})
</script>

<template>
  <div>
    <section class="sc-login py-main">
      <div class="container mw-sm">
        <div class="back-wrapper mb-4">
          <AntiButton variant="link" link="/account/login">
            <i class="ail ai-angle-left mr-2" />
            <span> Back </span>
          </AntiButton>
        </div>
        <div class="login-wrapper position-relative">
          <div class="header mb-0">
            <h1 class="text-secondary">VERIFICATION</h1>
            <p>
              Please enter the code that we provide via {{ accountType }} to
              {{ maskAccountId(accountIdValue, accountType) }}
            </p>
          </div>
          <div class="form-row">
            <div class="col-12" :class="falseOtpAnim ? 'false-input' : ''">
              <div class="input-wrapper input-code-wrapper">
                <input
                  :value="inputRef"
                  @input="inputChange"
                  type="number"
                  id="code"
                  name="code"
                  placeholder="code"
                />
              </div>
              <button class="btn code-wrapper mb-3" @click="focusInput">
                <div
                  v-for="(item, i) in Array(6)"
                  class="code-box"
                  :class="inputRef.length === i ? 'active' : ''"
                  :key="i"
                >
                  <span>
                    {{ inputRef[i] }}
                  </span>
                </div>
              </button>
            </div>
            <div class="col-12">
              <div class="d-flex justify-content-center">
                <button
                  class="btn btn-link px-2"
                  @click="handleResend"
                  :disabled="count > 0"
                >
                  <span v-if="count > 0">
                    Resend Code in {{ minutes() }}:{{ seconds() }}
                  </span>
                  <span v-else>Resend Code</span>
                </button>
              </div>
            </div>
          </div>
          <div v-if="isLoading" class="atlas-loading">
            <NuxtImg
              loading="lazy"
              src="/img/navbar/img_navbar-primary.svg"
              class="img-fluid img-loading"
              alt="logo"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
