type AccountInfoType = {
  id: number
  name: string
  gender: number | null
  gender_text: string | null
  phone_number: string
  email: string
  date_of_birth: string | null
  current_membership: string | null
},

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
