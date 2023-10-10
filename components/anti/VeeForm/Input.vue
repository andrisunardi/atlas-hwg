<script setup lang="ts">
import { useField } from "vee-validate"

const props = defineProps({
  as: {
    type: String,
    default: "input",
  },
  id: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: "text",
  },
  className: {
    type: String,
    default: "",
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
  disabled: {
    type: Boolean,
    default: false,
  },
  rows: {
    type: String,
    default: "5",
  },
  cols: {
    type: String,
    default: undefined,
  },
})

// get props
const {
  as,
  name,
  type,
  id,
  value,
  label,
  placeholder,
  disabled,
  className,
  cols,
  rows,
} = props

const {
  value: inputValue,
  errorMessage,
  handleBlur,
  handleChange,
} = useField(name, undefined, {
  initialValue: value,
})
</script>

<template>
  <div :class="['field', errorMessage ? 'is-invalid' : '', className]">
    <label :for="id" class="label" v-if="label">{{ label }}</label>
    <div class="form-control-wrapper">
      <input
        v-if="as === 'input'"
        :id="id"
        :name="name"
        :type="type"
        :placeholder="placeholder"
        class="form-control"
        :value="inputValue"
        @blur="handleBlur"
        @input="handleChange"
        :disabled="disabled"
      />
      <textarea
        v-if="as === 'textarea'"
        :id="id"
        :name="name"
        :type="type"
        :placeholder="placeholder"
        class="form-control"
        :value="inputValue"
        @blur="handleBlur"
        @input="handleChange"
        :disabled="disabled"
        :cols="cols"
        :rows="rows"
      />
      <span v-if="errorMessage" class="error">
        {{ errorMessage }}
      </span>
    </div>
  </div>
</template>
<style></style>
