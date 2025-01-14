import moment, { Moment } from "moment-timezone"
import { BEACH_CLUB_OUTLET_ID } from "~/utils/Constants"
import { formatTitle } from "~/utils/Utils"

enum ReservationType {
  App = 1,
  Whatsapp = 2,
}

enum ReservationPaymentType {
  DownPayment = 1,
  BookingFee = 2,
}

export type EventCalendar = {
  event_date: Date
  event_title: string
  event_image: string
  event_theme: string
}

export class Event {
  public RESERVATION_TYPE: typeof ReservationType
  public RESERVATION_PAYMENT_TYPE: typeof ReservationPaymentType

  constructor(
    public id: number,
    public name: string,
    public description: string,
    public imageUrl: string,
    public imagePublicUrl: string,
    public event_date: Moment,
    public openGate: string,
    public outlet: number,
    public outlet_name: string,
    public reservationType: number,
    public reservationPaymentType: number,
    public credit: number,
    public credit_description: string,
    public sponsor: number,
    public whatsapp: string,
    public generalAdmissionUrl: string,
    public generalAdmissionImageUrl: string,
    public inclusionList: string | null = null,
    public isUsingTicket: boolean = false,
    public terms_and_condition: string,
    public apple_music: string,
    public spotify: string,
    public youtube: string,
    public url: string,
    public is_reserved: boolean,
    public button_name: string,
    public button_link: string,
    public button_sticky: string,
    public slug: string
  ) {
    this.RESERVATION_TYPE = ReservationType
    this.RESERVATION_PAYMENT_TYPE = ReservationPaymentType
  }

  public get reservationPaymentTypeText() {
    const text = Object.entries(this.RESERVATION_PAYMENT_TYPE)
      .find(([, value]) => value === this.reservationPaymentType)?.[0]
      .toString()

    return formatTitle(text!)
  }

  public get outletName() {
    return this.outlet == BEACH_CLUB_OUTLET_ID
      ? "Atlas Beach Fest"
      : "Atlas Super Club"
  }

  public get reservationPaymentTypeDescription(): string {
    if (
      this.reservationPaymentType == this.RESERVATION_PAYMENT_TYPE.BookingFee
    ) {
      return "Your payment only goes for the booking & entry fee. No F&B credits given."
    } else if (
      this.reservationPaymentType == this.RESERVATION_PAYMENT_TYPE.DownPayment
    ) {
      return "Your payment is 100% credited for your purchases during your visit."
    }

    return ""
  }

  public static fromJson(json: any): Event {
    return new Event(
      json.id,
      json.name,
      json.description,
      json.image_url,
      json.image_detail_url,
      moment(json.date),
      json.open_gate,
      json.outlet?.id,
      json.outlet?.name,
      json.reservation_type,
      json.reservation_payment_type,
      json.credit,
      json.credit_description,
      json.sponsor,
      json.whatsapp,
      json.general_admission_url,
      json.general_admission_image_url,
      json.inclusion_list,
      json.is_using_ticket,
      json.terms_and_conditions,
      json.apple_music,
      json.spotify,
      json.youtube,
      json.url,
      json.is_reserved,
      json.button_name,
      json.button_link,
      json.button_sticky,
      json.slug
    )
  }
}
