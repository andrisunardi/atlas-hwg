import { helpers } from "@vuelidate/validators"

export const phoneNumberValidation = helpers.withMessage(
  "Only numbers are allowed",
  (value: string) => /^[0-9+\-\s]*$/.test(value)
)

export const nameValidation = helpers.withMessage(
  "Name must not contain digits or symbols",
  (value: string) => /^[a-zA-Z\s'-]*$/.test(value)
)
