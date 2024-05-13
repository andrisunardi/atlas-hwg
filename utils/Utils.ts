import { Moment } from "moment-timezone"
import { CURRENCY_LIST } from "./Constants"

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

export function formatPrice(value: number | string) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export function currencyConverter(value: number, currency: string) {
  const selectCurrency: any = CURRENCY_LIST.find((x) => x.currency === currency)
  const newValue = value ? value * selectCurrency.rate : 0

  return `${selectCurrency.currency} ${formatPrice(newValue)}`
}

export function isSuperClub() {
  const outlet_id = useCookie<number>("outlet_id")

  if (outlet_id.value === NIGHT_CLUB_OUTLET_ID) return true
  return false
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

export const experienceLink = (outlet: string, slug: string, id: number) => {
  const getSlug = outlet.includes("beach-club") ? "daybed" : "sofa"
  console.log("getSlug", getSlug)
  return (
    `/${getSlug}/` +
    slug.toLowerCase().replace("/", "").split(" ").join("-") +
    "-" +
    id
  )
}

export const outletLink = (slug: string) => {
  const getOutlet = slug.includes("beach-club")

  if (getOutlet === true) return "beach-club"
  else return "super-club"
}
