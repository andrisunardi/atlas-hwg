export type MembershipSelectType = {
  id: number
  code: string
  name: string
  description: string
  image_url: string
  banner_url: string
  is_active: boolean
  price: number
  benefits: BenefitType[]
  prices: null
}

export type BenefitType = {
  id: number
  membership_benefit_category_id: number
  name: string
  position: number
  is_promoted: boolean
  is_active: boolean
  created_at: Date
  updated_at: Date
  deleted_at: Date
}

export type MemberhsipDurationType = {
  id: number
  name: string
  duration: number
  duration_text: string
  type: number
  type_text: string
  price: number
}

export enum MEMBERSHIP_DURATION {
  Weekly = 1,
  Monthly = 2,
  Quarterly = 3,
  Annualy = 4,
}
