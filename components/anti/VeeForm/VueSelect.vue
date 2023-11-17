<script setup>
import vSelect from "vue-select"
import { useField } from "vee-validate"

const props = defineProps({
  id: {
    type: String,
    required: true,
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
  placeholder: {
    type: String,
    default: "",
  },
  vModel: {
    type: Any,
    default: "",
  },
})

// get props
const { name, value, placeholder, className } = props

// const {
//   value: inputValue,
//   errorMessage,
//   handleBlur,
//   handleChange,
// } = useField(name, undefined, {
//   initialValue: value,
// })
</script>

<template>
  <div :class="['field', errorMessage ? 'is-invalid' : '', className]">
    <vSelect
      :options="['wew', 'wew2', 'wew3']"
      :placeholder="placeholder"
      :searchable="false"
      :clearable="false"
      :v-model="vModel"
    />
    <span v-if="errorMessage" class="error">
      {{ errorMessage }}
    </span>
  </div>
</template>
