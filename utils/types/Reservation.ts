import { Moment } from "moment"
import { Event } from "models/Event"

export type EventDisplay = {
  img: string
  title: string
  event_date: Moment
  date: Moment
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

export type FormDisplay = {
  name: string
  mobileNumber: string
  email: string
  nationality: any
  message: string
}

export type NationalityDisplay = {
  label: string
  value: string
  id: number
}

export type SectionDisplay = {
  tableId: number
  coordinates: [number]
  shape: string
  status: number
  table: any
  action: number
  area?: string | null
  layout?: any | null
}

export type PacakageDisplay = {
  id: number
  name: string
  price: number
  inclusions: [string]
  limit: any
  is_best_deal: boolean
}

export enum TABLE_MAP_STATUS {
  Reservation = 1,
  WalkInWa = 2,
  Booked = 3,
  Disable = 4,
  WaitingForPayment = 5,
  Choosen = 100,
  Unknown = 120,
}
