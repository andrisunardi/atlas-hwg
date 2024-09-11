<script setup lang="ts">
import { maskAccountId } from "@/utils/Utils"

definePageMeta({
  layout: "login",
})

interface RegisterFormType {
  fullname?: string
  email: string
  nationality?: {
    label?: string
    value?: string
    id?: number
  }
  mobileNumber: string
  date?: Date
  gender?: number
}

const cookieRegisterForm = useCookie("tempRegisterForm")
const registerFormValue = cookieRegisterForm?.value || ""

const _page = usePage()
const router = useRouter()
const route = useRoute()
const falseOtpAnim = ref(false)

const authApi = useAuth()

const count = ref(60)
let intervalId: any = null

const inputRef = ref("")
const otpVia = String(route?.query?.via || "email")
const accountId =
  otpVia === "WhatsApp"
    ? registerFormValue?.mobileNumber?.replaceAll(" ", "")
    : registerFormValue?.email

const focusInput = () => {
  const getInput = document.getElementById("code")
  if (getInput) getInput.focus()
}

const inputChange = (e: any) => {
  if (e.target.value.length <= 6) inputRef.value = e.target.value
  if (e.target.value.length >= 6) document.getElementById("code")?.blur()
}

const handleResend = async () => {
  await authApi.handleOtp(accountId)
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

const handleGetOtp = async () => {
  if (accountId) {
    const res = await authApi.handleOtp(accountId)
    if (res.status !== 200) _page.handleToast("error", `<b>${res.message}</b>`)
  }
}

const changeMethod = () => {
  if (otpVia === "email")
    window.location.href = "/account/register/verification?via=WhatsApp"
  else window.location.href = "/account/register/verification?via=email"
}

onMounted(() => {
  handleGetOtp()

  focusInput()
  intervalId = setInterval(() => {
    if (count.value > 0) count.value--
  }, 1000) // Update every second
})

onUnmounted(() => clearInterval(intervalId))

watchEffect(async () => {
  if (inputRef.value.length === 6) {
    dataLayer({
      event: "enter_otp_code",
      content_section: "Register",
      content_title: "Verification",
    })
    try {
      const loginRes = await authApi.handleLogin(inputRef.value, accountId)
      if (loginRes.status === 200) {
        console.log("registered!")
        cookieRegisterForm.value = null
        dataLayer({
          event: "register_success",
        })
        _page.handleSendToast(
          "success",
          `<b>WELCOME TO ATLAS BEACH FEST!</b>\n<span>SEASIDE LUXURY AWAITS</span>`
        )

        router.push("/beach-club?loggedIn=1")
      } else {
      }
    } catch (error) {}
    falseOtpAnim.value = true
    inputRef.value = ""
    document.getElementById("code")?.focus()
    setTimeout(() => {
      falseOtpAnim.value = false
    }, 1000)
  }
})
</script>

<template>
  <div>
    <section class="sc-login py-main">
      <div class="container mw-sm">
        <div class="back-wrapper mb-2">
          <AntiButton variant="link" link="/account/register">
            <i class="ail ai-angle-left mr-2" />
            <span>Back</span>
          </AntiButton>
        </div>
        <div class="login-wrapper mb-4">
          <div class="header mb-0">
            <h1 class="text-secondary">VERIFICATION</h1>
            <p>
              Please enter the code that we provide via {{ otpVia }} to
              {{ maskAccountId(accountId, otpVia) }}
            </p>
          </div>
          <div class="form-row">
            <div class="col-12">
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
        </div>
        <div class="d-flex flex-column align-items-center">
          <p class="text-center text-gray-600 mb-0">
            Send the code via {{ otpVia === "email" ? "WhatsApp" : "email" }} to
            {{
              maskAccountId(
                otpVia === "email"
                  ? registerFormValue?.mobileNumber
                  : registerFormValue?.email,
                otpVia === "email" ? "WhatsApp" : "email"
              )
            }}
            instead?
          </p>
          <AntiButton
            variant="link"
            class-name="py-0 text-secondary"
            @click="changeMethod"
          >
            Send Otp
          </AntiButton>
        </div>
      </div>
    </section>
  </div>
</template>
