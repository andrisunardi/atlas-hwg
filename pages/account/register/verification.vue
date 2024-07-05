<script setup lang="ts">
import { maskAccountId } from "@/utils/Utils"

definePageMeta({
  layout: "login",
})

const router = useRouter()
const route = useRoute()
const authApi = useAuth()

const count = ref(60)
let intervalId: any = null

const inputRef = ref("")
const otpVia = String(route?.query?.via || "email")
const accountId =
  otpVia === "WhatsApp"
    ? authApi?.tempRegisterForm?.mobileNumber
    : authApi?.tempRegisterForm?.email

const focusInput = () => {
  const getInput = document.getElementById("code")
  if (getInput) getInput.focus()
}

const inputChange = (e: any) => {
  if (e.target.value.length <= 6) inputRef.value = e.target.value
  if (e.target.value.length >= 6) document.getElementById("code")?.blur()
}

const handleResend = async () => {
  await authApi.handleOtp(authApi.tempAccountId)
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
  const getAccountId =
    otpVia === "WhatsApp"
      ? authApi?.tempRegisterForm?.mobileNumber.replaceAll(" ", "")
      : authApi?.tempRegisterForm?.email

  console.log("getAccountId", getAccountId)
  if (getAccountId) await authApi.handleOtp(getAccountId)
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
    try {
      const regisRes = await authApi.handleRegister(inputRef.value, "email")

      if (regisRes.status === 200) {
        console.log("registered!")
        authApi.clearTemp()
        router.push("/beach-club?loggedIn=1")
      }
    } catch (error) {}
    inputRef.value = ""
    document.getElementById("code")?.focus()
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
                  <span>Resend Code in </span>
                  <span v-if="count > 0">{{ minutes() }}:{{ seconds() }}</span>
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
                  ? authApi?.tempRegisterForm?.mobileNumber
                  : authApi?.tempRegisterForm?.email,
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
