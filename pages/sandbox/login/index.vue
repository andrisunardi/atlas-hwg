<script setup lang="ts">
import { useVuelidate } from "@vuelidate/core"
import { required, email } from "@vuelidate/validators"

definePageMeta({
  layout: "login",
})

const formData = ref({
  email: "",
  password: "",
})

const rules = {
  email: { required, email },
  password: { required },
}

const v$ = useVuelidate(rules, formData)

const submitForm = () => {
  v$.value.$touch() // Trigger validation

  // If there are pending validations or errors, don't submit the form
  if (v$.value.$pending || v$.value.$error) return

  console.log("value", formData.value)
}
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
          <button class="btn btn-google">
            <img src="/img/common/img_icon-google.png" alt="google" />
            <span> Connect with Google </span>
          </button>
          <div class="line-dashed">
            <div class="dashed" />
            <span class="text">OR</span>
          </div>
          <form class="form" @submit.prevent="submitForm">
            <div class="form-row">
              <div class="col-12">
                <div class="input-wrapper">
                  <input
                    v-model="formData.email"
                    type="text"
                    id="email"
                    name="email"
                    placeholder="Email"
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
                <div class="input-wrapper">
                  <input
                    v-model="formData.password"
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Password"
                  />
                  <div
                    class="input-errors"
                    v-for="error of v$.password.$errors"
                    :key="error.$uid"
                  >
                    <span class="font-size-12px text-danger">
                      {{ error.$message }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="col-12">
                <div class="d-flex justify-content-end mb-4">
                  <AntiButton
                    type="button"
                    variant="link-secondary"
                    class="text-capitalize"
                  >
                    Forgot Password?
                  </AntiButton>
                </div>
              </div>
              <div class="col-12">
                <AntiButton
                  type="submit"
                  variant="primary"
                  class="btn-block mb-3"
                >
                  Continue
                </AntiButton>
                <div class="d-flex justify-content-center">
                  <span
                    >Don’t have an account?
                    <nuxt-link
                      to="/sandbox/register"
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
