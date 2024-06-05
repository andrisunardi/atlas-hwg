<script setup lang="ts">
import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"

definePageMeta({
  layout: "login",
})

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

onMounted(() => focusInput())
</script>

<template>
  <div>
    <section class="sc-login py-main">
      <div class="container mw-sm">
        <div class="back-wrapper">
          <AntiButton variant="link" link="/account/register">
            <i class="ail ai-angle-left mr-2" />
            <span> Back </span>
          </AntiButton>
        </div>
        <div class="login-wrapper">
          <div class="header mb-0">
            <h1 class="text-secondary">VERIFICATION</h1>
            <p>
              Please enter the code that we provide via email to j***@gmail.com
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
                <button class="btn">
                  <span>Resend Code in 0:59</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
