import { Moment } from "moment-timezone"
import { Event } from "models/Event"

export type EventDisplay = {
  id: number
  img: string
  title: string
  name: string
  date: Moment
  event_date: string
  label: string
  theme: string
  outlet: string
  description: string
  terms_and_condition: string
  apple_music: string
  spotify: string
  youtube: string
  watch_teaser: string
  className: string
  general_admission_url: string
  credit: number
  credit_description: string
  is_reserved: boolean
  button_name: string
  button_link: string
}

export type BandDisplay = {
  id: number
  name: string
  image_url: string
}

export type ScheduleDisplay = {
  outlet_id: number
  date: string
  reservation_available: boolean
  walkin_available: boolean
  is_on_event: boolean
  is_reserved: boolean
  cover_image: string
  reservation_payment_type: number
  bands: BandDisplay[]
  event: Event
}

export type SectionList = {
  value: number
  text: string
}

export type TableSection = {
  id: number
  name: string
  position: number
}

export type EtaDisplay = {
  hours: number
  minutes: number
  seconds: number
}

export type FormDisplay = {
  name: string
  mobileNumber: string
  date: string
  email: string
  nationality: any
  eta: EtaDisplay | string
  message: string
}

export type NationalityDisplay = {
  label: string
  value: string
  id: number
}

export type SectionGroup = {
  id: number
  is_full_day: boolean
  name: string
  start_time: string
  end_time: string
}

export type SectionPrice = {
  group: SectionGroup
  id: number
  price: number
  minimum_cost: number
}

export type SectionDisplay = {
  id: number
  image_url: string
  is_show: boolean
  maximum_capacity: number
  name: string
  prices: SectionPrice[]
  selectedPrice: SectionPrice
  sectionName: SectionList
  table_section: TableSection
}

export type SpotDisplay = {
  id: number
  down_payment: number
  name: string
}

export type PacakageDisplay = {
  id: number
  name: string
  price: number
  inclusions: [string]
  limit: any
  is_best_deal: boolean
}

export type TablePriceGroup = {
  end_time: string
  id: number
  is_full_day: boolean
  name: string
  start_time: string
}

export type TableCardPrice = {
  id: number
  minimum_cost: number
  minimum_cost_weekday: number
  minimum_cost_weekend: number
  price: number
  price_weekday: number
  price_weekend: number
  group: TablePriceGroup
}

export type TableCard = {
  id: number
  image_url: string
  maximum_capacity: number
  name: string
  prices: TableCardPrice[]
}

export enum TABLE_MAP_STATUS {
  // ==== old type ====
  // Reservation = 1,
  // WalkInWa = 2,
  // Booked = 3,
  // Disable = 4,
  // WaitingForPayment = 5,

  // ==== new type ====
  Available = 1,
  OnHold = 2,
  SoldOut = 3,
  Choosen = 100,
  Unknown = 120,
}

export enum RESERVATION_STATUS {
  WaitingForPayment = 0,
  Pending = 1,
  Confirmed = 2,
  Seated = 3,
  NoShow = 4,
  Cancelled = 5,
  PaymentExpired = 6,
  NoResponse = 7,
  Walkout = 8,
  ClosedBill = 9,
}

export enum CALENDAR_STATUS {
  Reguler = 1,
  Event = 2,
  WalkIn = 3,
  Off = 4,
}
