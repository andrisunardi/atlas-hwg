export enum TABLE_MAP_STATUS {
  Reservation = 1,
  WalkInWa = 2,
  Booked = 3,
  Disable = 4,
  WaitingForPayment = 5,
  Choosen = 100,
  Unknown = 120,
}

export const SECTION_LIST = [
  {
    value: 0,
    text: "All Section",
  },
  {
    value: 1,
    text: "Left Section",
  },
  {
    value: 2,
    text: "Mid Section",
  },
  {
    value: 3,
    text: "Backstage",
  },
  {
    value: 4,
    text: "VVIP",
  },
  {
    value: 5,
    text: "Right Section",
  },
  {
    value: 7,
    text: "Sliding Pool",
  },
  {
    value: 8,
    text: "Poolbar Section",
  },
]

export const CURRENCY_LIST = [
  {
    currency: "IDR",
    rate: 1,
    flag: "/img/reservation/flags/id.svg",
  },
  {
    currency: "USD",
    rate: 0.000064,
    flag: "/img/reservation/flags/us.svg",
  },
  {
    currency: "EUR",
    rate: 0.000059,
    flag: "/img/reservation/flags/eu.svg",
  },
]
