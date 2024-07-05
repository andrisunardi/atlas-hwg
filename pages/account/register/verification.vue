<script setup lang="ts">
import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"

definePageMeta({
  layout: "login",
})

const router = useRouter()
const authApi = useAuth()

const count = ref(60)
let intervalId: any = null

const inputRef = ref("")

const focusInput = () => {
  const getInput = document.getElementById("code")
  if (getInput) getInput.focus()
}

const inputChange = (e: any) => {
  const tempInput = inputRef.value

  if (e.target.value.length <= 6) inputRef.value = e.target.value
  else {
    inputRef.value = ""
    inputRef.value = tempInput
  }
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

onMounted(() => {
  focusInput()

  intervalId = setInterval(() => {
    if (count.value > 0) count.value--
  }, 1000) // Update every second
})

onUnmounted(() => clearInterval(intervalId))

watchEffect(async () => {
  if (inputRef.value.length === 6) {
    const regisRes = await authApi.handleRegister(inputRef.value, "email")

    if (regisRes.status === 200) {
      console.log("ok")
      router.push("/beach-club?loggedIn=1")
    } else inputRef.value = ""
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
              Please enter the code that we provide via email to
              {{ authApi.tempRegisterForm.email }}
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
                  :disabled="inputRef.length >= 6"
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
      </div>
    </section>
  </div>
</template>
