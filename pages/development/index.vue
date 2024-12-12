<script setup>
import useVuelidate from "@vuelidate/core"
import { email, required } from "@vuelidate/validators"

const state = reactive({
  name: "",
  email: "",
})
const rules = {
  name: { required },
  email: { required, email },
}

const v$ = useVuelidate(rules, state)

const submitForm = () => {
  v$.value.$touch() // Trigger validation

  if (v$.value.$pending || v$.value.$error) {
    // If there are pending validations or errors, don't submit the form
    return
  }

  console.log("state", state)
}
</script>

<template>
  <div>
    <section class="py-main">
      <form @submit.prevent="submitForm" class="py-main">
        <input
          v-model="state.name"
          type="text"
          id="name"
          name="name"
          placeholder="Name"
        />

        <input
          v-model="state.email"
          type="email"
          id="email"
          name="email"
          placeholder="email"
        />

        <button type="submit">submit</button>
      </form>
    </section>
  </div>
</template>
