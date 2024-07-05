<script setup lang="ts">
import { maskAccountId, validateAccountId } from "@/utils/Utils"

definePageMeta({
  layout: "login",
})

const router = useRouter()
const authApi = useAuth()

const count = ref(60)
let intervalId: any = null

const inputRef = ref("")
const accountType = validateAccountId(authApi.tempAccountId)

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
  const getAccountId = authApi?.tempAccountId
  if (getAccountId) await authApi.handleOtp(getAccountId)
}

onMounted(() => {
  handleGetOtp()

  focusInput()
  intervalId = setInterval(() => {
    if (count.value > 0) count.value--
  }, 1000)
  // Update every second
})

onUnmounted(() => clearInterval(intervalId))

watchEffect(async () => {
  if (inputRef.value.length === 6) {
    try {
      const loginRes = await authApi.handleLogin(inputRef.value)

      if (loginRes.status === 200) {
        authApi.clearTemp()
        router.push("/beach-club?loggedIn=1")
      }
    } catch (error) {
      inputRef.value = ""
      document.getElementById("code")?.focus()
    }
  }
})
</script>

<template>
  <div>
    <section class="sc-login py-main">
      <div class="container mw-sm">
        <div class="back-wrapper mb-2">
          <AntiButton variant="link" link="/account/login">
            <i class="ail ai-angle-left mr-2" />
            <span> Back </span>
          </AntiButton>
        </div>
        <div class="login-wrapper">
          <div class="header mb-0">
            <h1 class="text-secondary">VERIFICATION</h1>
            <p>
              Please enter the code that we provide via {{ accountType }} to
              {{ maskAccountId(authApi.tempAccountId, accountType) }}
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
      </div>
    </section>
  </div>
</template>
