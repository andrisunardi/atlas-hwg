import moment, { Moment } from "moment-timezone"
import { CURRENCY_LIST } from "./Constants"
import { MEMBERSHIP_DURATION } from "./types/Membership"

// ** Type
import type { CountryInfo } from "./types/VueTelInput"

export function isProduction() {
  const config = useRuntimeConfig()
  return config.environment == "production"
}

export function isStaging() {
  const config = useRuntimeConfig()
  return config.environment == "staging"
}

export function isLocal() {
  const config = useRuntimeConfig()
  return config.environment == "local"
}

export function formatTitle(text: string): string {
  const result = text!.replace(/([A-Z])/g, " $1")
  return result.charAt(0).toUpperCase() + result.slice(1)
}

export function getEventSlug(title: string, date: Moment) {
  const eventName = title
    .toLowerCase()
    .replaceAll("-", "")
    .replaceAll("  ", " ")
    .replaceAll(" ", "-")
  const eventDate = date.format("YYYY-MM-DD")
  return `${eventName}-${eventDate}-at-atlas-beach-fest`
}

export function dataLayer(data: object) {
  if (window.dataLayer) window.dataLayer.push(data)
}

export function ecomDataLayer(data: object) {
  if (window.dataLayer) {
    window.dataLayer.push({ ecommerce: null })
    window.dataLayer.push(data)
  }
}

export function snakeCase(inputString: string) {
  if (typeof inputString !== "string") {
    throw new Error("Input should be a string")
  }

  return inputString.replace(/\s+/g, "_").toLowerCase()
}

export function countWords(text: string) {
  // Remove leading and trailing whitespaces
  text = text.trim()

  // Handle empty input
  if (text === "") {
    return 0
  }

  // Split the text into words using regular expression
  var words = text.split(/\s+/)

  // Count the number of words
  return words.length
}

export function formatPrice(value: number | string, currency: string) {
  if (value)
    if (currency === "IDR") {
      return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    } else {
      return value
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    }

  return ""
}

export const handlePriceEmpty = (value: number) => {
  if (value > 0)
    return `IDR${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`
  else return "-"
}

export function currencyConverter(value: number, currency: string) {
  const selectCurrency: any = CURRENCY_LIST.find((x) => x.currency === currency)
  const newValue = value ? value * selectCurrency.rate : 0

  return `${selectCurrency.currency} ${formatPrice(
    newValue,
    selectCurrency.currency
  )}`
}

export function convertTo12HourFormat(time24: string) {
  // Split the time string into hours and minutes
  var [hours, minutes] = time24.split(":").map(Number)

  // Determine AM or PM
  var period = hours >= 12 ? "PM" : "AM"

  // Convert hours to 12-hour format
  hours = hours % 12 || 12 // '|| 12' ensures that 0 gets converted to 12

  // Format the time
  var time12 =
    hours.toString().padStart(2, "0") +
    ":" +
    minutes.toString().padStart(2, "0") +
    " " +
    period

  return time12
}

export const eventLink = (slug: string, id: number) =>
  "/events/" +
  slug.toLowerCase().replace("/", "").split(" ").join("-") +
  "-" +
  id

export const experienceLink = (outlet: string, slug: string) => {
  const getSlug = outlet.includes("beach-club") ? "daybed" : "sofa"
  return `/${getSlug}/` + slug
}

export const outletLink = (slug: string) => {
  const getOutlet = slug.includes("beach-club")

  if (getOutlet === true) return "beach-club"
  else return "super-club"
}

export function validateAccountId(input: string) {
  // Regular expression for validating an email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  // Regular expression for validating a phone number
  // This regex checks for numbers starting with "08" or other digits
  const phoneRegex = /^(\+?\d{1,3}[-.\s]?|08)\d{7,14}$/

  if (emailRegex.test(input)) {
    return "email"
  } else if (phoneRegex.test(input)) {
    return "WhatsApp"
  } else {
    return "invalid"
  }
}

export function maskAccountId(accountId: string, accountType: string) {
  if (accountType === "WhatsApp") {
    // Ensure the phone number is a string
    accountId = accountId?.toString()

    // Check if the phone number length is sufficient
    if (accountId?.length < 3) {
      throw new Error("Phone number is too short to mask properly.")
    }

    // Mask the middle digits
    let masked =
      accountId &&
      accountId.slice(0, 2) +
        "*".repeat(accountId?.length - 3) +
        accountId.slice(-1)
    return masked
  } else if (accountType === "email") {
    // Split the email into local part and domain
    if (accountId?.split("@")) {
      const [localPart, domain] = accountId.split("@")

      // Replace all characters in the local part with '*' except for the first one
      const maskedLocalPart = localPart[0] + "*".repeat(localPart.length - 1)

      // Join the masked local part with the domain
      return `${maskedLocalPart}@${domain}`
    }

    return accountId
  }
}

export const handleValidMembershipDate = (
  value: number,
  remaining?: string | undefined
) => {
  //prettier-ignore
  let result

  if (remaining) result = moment(remaining)
  else result = moment()

  if (value === MEMBERSHIP_DURATION.Weekly) result.add(7, "days")
  else if (value === MEMBERSHIP_DURATION.Monthly) result.add(30, "days")
  else if (value === MEMBERSHIP_DURATION.Quarterly) result.add(90, "days")
  else if (value === MEMBERSHIP_DURATION.Annualy) result.add(1, "years")

  return result
}

export const handleValueColor = (val: string) => {
  if (val === "✓") return "text-success"
  else if (val === "✕") return "text-danger"
  else return ""
}

export function formatGoogleDate(dateObject: any) {
  const { year, month, day } = dateObject

  // Pad month and day with leading zeros if necessary
  const formattedMonth = month.toString().padStart(2, "0")
  const formattedDay = day.toString().padStart(2, "0")

  return `${year}-${formattedMonth}-${formattedDay}`
}

// export const handleCountryChange = (
//   country: CountryInfo,
//   formData: any,
//   field: string
// ) => {

//   formData[field] = `${country.dialCode}`.replace(/\D/g, "")
// }

export const handleCountryChange = (
  country: CountryInfo,
  formData: any,
  field: string
) => {
  const newDialCode = country.dialCode.replace(/\D/g, "")
  const currentNumber = formData.mobileNumber

  const mobileNumber = currentNumber.startsWith(newDialCode)
    ? currentNumber
    : currentNumber.startsWith(0)
    ? "62" + currentNumber.substring(1)
    : newDialCode

  formData[field] = mobileNumber
}

export const handleVueTelInput = (formData: any, field: string) => {
  // Ensure that only numbers are allowed
  formData[field] = formData[field].replace(/\D/g, "")
}
