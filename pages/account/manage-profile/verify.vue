<script setup lang="ts">
definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const route = useRoute()
const router = useRouter()
const authApi = useAuth()

const accountType = route.query.type || "email"
const accountIdValue =
  accountType === "email"
    ? authApi.accountInfo.email
    : authApi.accountInfo.phone

const count = ref(60)
let intervalId: any = null

const minutes = () => {
  const mins = Math.floor(count.value / 60)
  return mins < 10 ? "0" + mins : mins
}
const seconds = () => {
  const secs = count.value % 60
  return secs < 10 ? "0" + secs : secs
}

const handleResend = async () => {
  await authApi.handleOtp(accountIdValue)
  count.value = 60
}

const inputRef = ref("")
const focusInput = () => {
  const getInput = document.getElementById("code")
  if (getInput) getInput.focus()
}

const inputChange = (e: any) => {
  if (e.target.value.length <= 6) inputRef.value = e.target.value
  if (e.target.value.length >= 6) document.getElementById("code")?.blur()
}

onMounted(() => {
  handleResend()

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
      const loginRes = await authApi.handleLogin(inputRef.value, accountIdValue)

      console.log("loginRes", loginRes)
      if (loginRes.status === 200) {
        router.push("/account/manage-profile")
        useNuxtApp().$toast["success"](`<b>Verfication Success!</b>`)
      } else {
        inputRef.value = ""
        document.getElementById("code")?.focus()
      }
    } catch (error) {
      inputRef.value = ""
      document.getElementById("code")?.focus()
    }
  }
})
</script>

<template>
  <div class="account-manage-profile">
    <AntiBreadcrumb
      class="pb-3"
      :noRootUrl="true"
      :path="`/account/manage-profile/verify-email`"
    />
    <div class="login-wrapper">
      <div class="header mb-0">
        <h1 class="text-secondary">VERIFICATION</h1>
        <p>
          Please enter the code that we provide via {{ accountType }} to
          {{ maskAccountId(accountIdValue, accountType) }}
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
</template>
