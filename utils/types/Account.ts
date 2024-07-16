type MembershipSelectType = {
  id: number
  code: string
  name: string
  description: string
  image_url: string
  banner_url: string
  is_active: boolean
  price: number
  benefits: Benefit[]
  prices: null
}

type Benefit = {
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

type AccountInfoType = {
  id: number
  name: string
  gender: number
  gender_text: string
  date_of_birth: Date
  phone_number: string
  phone: null
  email: string
  image_url: string
  identity_card_number: null
  identity_card_image_url: null
  point: number
  coin: null
  type_id: number
  type: {
    name: string
    discount: number
  }
  status: number
  status_text: string
  unique_identifier: string
  phone_verified_at: null
  email_verified_at: Date
  total_visit: number
  wallet_transaction_status: any[]
  first_name: string
  last_name: string
  current_membership: null
}

// type AccountInfoType = {
//   id: number
//   name: string
//   gender: number | null
//   gender_text: string | null
//   phone_number: string
//   email: string
//   date_of_birth: string | null
//   current_membership: string | null
// }

type RegisterFormType = {
  fullname?: string
  email: string
  nationality?: {
    label?: string
    value?: string
    id?: number
  }
  mobileNumber: string
  date?: Date
  gender?: number
}
