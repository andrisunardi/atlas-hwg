<script setup lang="ts">
import { useField } from "vee-validate"

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    default: undefined,
  },
  name: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: "",
  },
  placeholder: {
    type: String,
    default: "",
  },
})

// get props
const { name, id, value, label, placeholder } = props

const {
  value: inputValue,
  errorMessage,
  handleChange,
} = useField(name, undefined, {
  initialValue: value,
})
</script>

<template>
  <div class="field">
    <select :name="name" :id="id">
      <option value="" disabled selected>Select Subject</option>
      <option value="Private events">Private events</option>
      <option value="Partnership">Partnership</option>
      <option value="Bulk booking">Bulk booking</option>
      <option value="Others">Others</option>
    </select>
    <span v-if="errorMessage" class="error">
      {{ errorMessage }}
    </span>
  </div>
</template>

<style></style>
